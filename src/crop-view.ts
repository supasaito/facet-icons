/**
 * Embeddable square-viewport image cropper (not a Modal — it renders into a
 * host element so the icon picker can show it inline on its "image" tab).
 *
 * Model: the square stage *is* the crop. The user pans and zooms the source
 * image behind it; whatever shows through the square is exported. A checkerboard
 * backdrop makes transparency visible, and the export canvas is left unfilled so
 * PNG alpha is preserved end-to-end. The default fit is "contain" (whole image
 * inside the square), which keeps logos intact with transparent margins.
 */
import { setIcon } from 'obsidian';
import { EXPORT_SIZE } from './custom-icon';
import { t } from './i18n';

const MIN_ZOOM = 0.3;
const MAX_ZOOM = 6;

/** Corner style baked into the exported PNG (transparent corners). */
export type Rounding = 'square' | 'slight' | 'round';

/** Corner radius of the "slight" option, as a fraction of the icon size. */
const SLIGHT_RATIO = 0.22;

/** CSS border-radius for a rounding option (used for the live preview). */
function roundingCss(r: Rounding): string {
  return r === 'round' ? '50%' : r === 'slight' ? `${SLIGHT_RATIO * 100}%` : '0';
}

export interface CropViewCallbacks {
  onApply: (blob: Blob) => void;
  onCancel: () => void;
}

export class CropView {
  private readonly stageEl: HTMLElement;
  private readonly imgEl: HTMLImageElement;

  /** Multiplier over the base "contain" fit; 1 = whole image fits the square. */
  private zoom = 1;
  /** Image-center offset from stage center, in stage CSS pixels. */
  private offsetX = 0;
  private offsetY = 0;

  /** Stage edge length in CSS px, and the base contain-fit scale. Set on mount. */
  private stageSize = 0;
  private fit = 1;

  private dragPointerId: number | null = null;
  private dragStartX = 0;
  private dragStartY = 0;

  /** Corner style baked into the exported icon. */
  private rounding: Rounding = 'square';
  private readonly roundingBtns = new Map<Rounding, HTMLElement>();

  constructor(
    private readonly host: HTMLElement,
    private readonly image: HTMLImageElement,
    private readonly cb: CropViewCallbacks
  ) {
    host.empty();
    host.addClass('facet-crop-view');

    this.stageEl = host.createDiv('facet-crop-stage');
    this.imgEl = this.stageEl.createEl('img', { cls: 'facet-crop-img' });
    this.imgEl.src = image.src;
    this.imgEl.draggable = false;

    this.buildControls();
    this.attachPointerHandlers();

    // Wait for layout so the stage has a measurable size before fitting.
    requestAnimationFrame(() => this.measureAndReset());
  }

  private buildControls() {
    const controls = this.host.createDiv('facet-crop-controls');

    const zoomOut = controls.createEl('button', { cls: 'facet-crop-zoom-btn' });
    setIcon(zoomOut, 'minus');
    zoomOut.setAttribute('aria-label', t.cropZoomOut);

    const slider = controls.createEl('input', { cls: 'facet-crop-slider' });
    slider.type = 'range';
    slider.min = String(MIN_ZOOM);
    slider.max = String(MAX_ZOOM);
    slider.step = '0.01';
    slider.value = String(this.zoom);
    this.sliderEl = slider;

    const zoomIn = controls.createEl('button', { cls: 'facet-crop-zoom-btn' });
    setIcon(zoomIn, 'plus');
    zoomIn.setAttribute('aria-label', t.cropZoomIn);

    slider.addEventListener('input', () => this.setZoom(parseFloat(slider.value)));
    zoomOut.addEventListener('click', () => this.setZoom(this.zoom - 0.2));
    zoomIn.addEventListener('click', () => this.setZoom(this.zoom + 0.2));

    this.buildRoundingControls();

    const footer = this.host.createDiv('facet-crop-footer');
    const cancel = footer.createEl('button', { text: t.cropCancel });
    cancel.addEventListener('click', () => this.cb.onCancel());

    const apply = footer.createEl('button', {
      text: t.cropApply,
      cls: 'mod-cta',
    });
    apply.addEventListener('click', () => this.apply());
  }

  private sliderEl!: HTMLInputElement;

  /** Three shape buttons (square / rounded / circle) that preview live. */
  private buildRoundingControls() {
    const row = this.host.createDiv('facet-crop-rounding');
    const options: { id: Rounding; label: string }[] = [
      { id: 'square', label: t.cropCornersSquare },
      { id: 'slight', label: t.cropCornersRounded },
      { id: 'round', label: t.cropCornersCircle },
    ];
    for (const { id, label } of options) {
      const btn = row.createEl('button', { cls: 'facet-crop-shape-btn' });
      btn.setAttribute('aria-label', label);
      const shape = btn.createSpan('facet-crop-shape');
      shape.style.borderRadius = roundingCss(id);
      btn.addEventListener('click', () => this.setRounding(id));
      this.roundingBtns.set(id, btn);
    }
    this.setRounding('square');
  }

  private setRounding(r: Rounding) {
    this.rounding = r;
    this.roundingBtns.forEach((btn, id) => btn.toggleClass('is-active', id === r));
    // WYSIWYG: round the square viewport the same way the export is clipped.
    this.stageEl.style.borderRadius = roundingCss(r);
  }

  private attachPointerHandlers() {
    const stage = this.stageEl;

    stage.addEventListener('pointerdown', (e) => {
      this.dragPointerId = e.pointerId;
      this.dragStartX = e.clientX - this.offsetX;
      this.dragStartY = e.clientY - this.offsetY;
      stage.setPointerCapture(e.pointerId);
      stage.addClass('is-dragging');
    });

    stage.addEventListener('pointermove', (e) => {
      if (this.dragPointerId !== e.pointerId) return;
      this.offsetX = e.clientX - this.dragStartX;
      this.offsetY = e.clientY - this.dragStartY;
      this.applyTransform();
    });

    const endDrag = (e: PointerEvent) => {
      if (this.dragPointerId !== e.pointerId) return;
      this.dragPointerId = null;
      stage.removeClass('is-dragging');
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    stage.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
        this.setZoom(this.zoom * factor);
      },
      { passive: false }
    );
  }

  /** Measures the stage, computes the contain-fit, and recenters the image. */
  private measureAndReset() {
    this.stageSize = this.stageEl.clientWidth || 1;
    const nw = this.image.naturalWidth || 1;
    const nh = this.image.naturalHeight || 1;
    this.fit = Math.min(this.stageSize / nw, this.stageSize / nh);

    // Base (unzoomed) display size in CSS px — transform scales from here.
    this.imgEl.style.width = `${nw * this.fit}px`;
    this.imgEl.style.height = `${nh * this.fit}px`;

    this.zoom = 1;
    this.offsetX = 0;
    this.offsetY = 0;
    this.sliderEl.value = '1';
    this.applyTransform();
  }

  private setZoom(value: number) {
    this.zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
    this.sliderEl.value = String(this.zoom);
    this.applyTransform();
  }

  private applyTransform() {
    this.imgEl.style.transform =
      `translate(-50%, -50%) translate(${this.offsetX}px, ${this.offsetY}px) scale(${this.zoom})`;
  }

  /** Renders the current viewport to a 256×256 transparent PNG and reports it. */
  private apply() {
    const S = this.stageEl.clientWidth || this.stageSize || 1;
    const r = EXPORT_SIZE / S;

    const canvas = document.createElement('canvas');
    canvas.width = EXPORT_SIZE;
    canvas.height = EXPORT_SIZE;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const nw = this.image.naturalWidth || 1;
    const nh = this.image.naturalHeight || 1;
    const drawScale = this.fit * this.zoom * r;
    const dw = nw * drawScale;
    const dh = nh * drawScale;
    const cx = EXPORT_SIZE / 2 + this.offsetX * r;
    const cy = EXPORT_SIZE / 2 + this.offsetY * r;

    // Clip to the chosen corner style so the exported PNG carries it (with
    // transparent corners), rather than relying on CSS at render time.
    ctx.save();
    this.clipToRounding(ctx, EXPORT_SIZE);
    ctx.drawImage(this.image, cx - dw / 2, cy - dh / 2, dw, dh);
    ctx.restore();

    canvas.toBlob((blob) => {
      if (blob) this.cb.onApply(blob);
    }, 'image/png');
  }

  private clipToRounding(ctx: CanvasRenderingContext2D, size: number) {
    if (this.rounding === 'square') return;
    ctx.beginPath();
    if (this.rounding === 'round') {
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    } else {
      roundRectPath(ctx, 0, 0, size, size, SLIGHT_RATIO * size);
    }
    ctx.clip();
  }
}

/** Adds a rounded-rectangle sub-path (radius clamped to half the shorter side). */
function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}
