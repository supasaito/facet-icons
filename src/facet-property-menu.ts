/**
 * Shared context menu for a property's type-icon in the Properties panel,
 * pooled across the facet-* plugins. VENDORED VERBATIM into each plugin — keep
 * the copies identical (they coordinate through one global registry).
 *
 * Obsidian fires no event for a right-click on `.metadata-property-icon`, so
 * each plugin must hijack the DOM itself. If two plugins did that independently
 * they would each pop their own menu. Instead:
 *
 *   - Every facet plugin installs its OWN listeners (via `registerDomEvent`, so
 *     they are auto-removed on unload — no cross-plugin code lingers).
 *   - Menu ITEMS come from a shared registry of contributors on `globalThis`,
 *     so whichever plugin's listener fires first builds one menu from ALL
 *     plugins' items.
 *   - A short "opening" guard on the registry stops a second plugin's listener
 *     from opening a duplicate for the same gesture.
 *
 * Net effect: right-clicking a property icon shows a single merged menu, and it
 * works whether one facet plugin is installed or several.
 */
import { App, Menu, MarkdownView, Platform, Plugin, TFile } from 'obsidian';

/**
 * Shared section id for facet-* items in Obsidian's own menus (the folder /
 * file `file-menu`). Items carrying the same section are grouped together with
 * a separator, so every facet plugin's entries appear as one block. This is the
 * only way to "merge" those menus — there is no submenu API.
 */
export const FACET_MENU_SECTION = 'facet';

export interface FacetPropertyMenuContext {
  app: App;
  file: TFile;
  key: string;
}

export type FacetPropertyMenuContributor = (
  menu: Menu,
  ctx: FacetPropertyMenuContext
) => void;

interface Registry {
  contributors: FacetPropertyMenuContributor[];
  opening: boolean;
}

/** Bump the version suffix only if the shape below changes incompatibly. */
const REGISTRY_KEY = '__facetPropertyMenu_v1__';

function registry(): Registry {
  const g = globalThis as unknown as Record<string, Registry | undefined>;
  return (g[REGISTRY_KEY] ??= { contributors: [], opening: false });
}

/** Hold time (ms) that turns a mobile touch into a long-press. */
const LONG_PRESS_MS = 400;
/** Movement (px) past which a mobile touch is a scroll, not a press. */
const MOVE_TOLERANCE = 10;

/**
 * Registers a contributor that adds items to the shared menu. Returns a
 * remover; pass it to `plugin.register(...)` so it is called on unload.
 */
export function registerFacetPropertyMenu(
  contributor: FacetPropertyMenuContributor
): () => void {
  const reg = registry();
  reg.contributors.push(contributor);
  return () => {
    const i = reg.contributors.indexOf(contributor);
    if (i >= 0) reg.contributors.splice(i, 1);
  };
}

/**
 * Installs this plugin's own DOM trigger. Each facet plugin calls this once;
 * listeners are owned by the plugin (auto-removed on unload).
 */
export function installFacetPropertyMenuTrigger(plugin: Plugin, app: App): void {
  if (Platform.isMobile) {
    let pressTimer: number | null = null;
    let pressStart: { x: number; y: number } | null = null;
    let suppressClick = false;
    const cancel = () => {
      if (pressTimer != null) window.clearTimeout(pressTimer);
      pressTimer = null;
      pressStart = null;
    };

    plugin.registerDomEvent(
      document,
      'touchstart',
      (evt) => {
        cancel();
        suppressClick = false;
        const touch = evt.touches[0];
        const iconEl = (evt.target as HTMLElement | null)?.closest(
          '.metadata-property-icon'
        );
        if (!touch || !iconEl) return;
        const ctx = resolve(app, iconEl);
        if (!ctx) return;
        const x = touch.clientX;
        const y = touch.clientY;
        pressStart = { x, y };
        pressTimer = window.setTimeout(() => {
          pressTimer = null;
          suppressClick = true;
          openGuarded(ctx, { x, y });
        }, LONG_PRESS_MS);
      },
      true
    );
    plugin.registerDomEvent(
      document,
      'touchmove',
      (evt) => {
        const touch = evt.touches[0];
        if (pressTimer == null || !pressStart || !touch) return;
        const dx = touch.clientX - pressStart.x;
        const dy = touch.clientY - pressStart.y;
        if (dx * dx + dy * dy > MOVE_TOLERANCE * MOVE_TOLERANCE) cancel();
      },
      true
    );
    plugin.registerDomEvent(document, 'touchend', () => cancel(), true);
    plugin.registerDomEvent(
      document,
      'click',
      (evt) => {
        if (!suppressClick) return;
        suppressClick = false;
        if (
          (evt.target as HTMLElement | null)?.closest('.metadata-property-icon')
        ) {
          evt.preventDefault();
          evt.stopPropagation();
        }
      },
      true
    );
  } else {
    plugin.registerDomEvent(
      document,
      'contextmenu',
      (evt) => {
        const iconEl = (evt.target as HTMLElement | null)?.closest(
          '.metadata-property-icon'
        );
        if (!iconEl) return;
        const ctx = resolve(app, iconEl);
        if (!ctx) return;
        // Take over from Obsidian's native property handler entirely.
        evt.preventDefault();
        evt.stopPropagation();
        openGuarded(ctx, { x: evt.clientX, y: evt.clientY });
      },
      true
    );
  }
}

/** Resolves the property key + owning file for a clicked icon element. */
function resolve(app: App, iconEl: Element): FacetPropertyMenuContext | null {
  const key = iconEl
    .closest('.metadata-property')
    ?.getAttribute('data-property-key');
  if (!key) return null;
  const file = fileForElement(app, iconEl as HTMLElement);
  return file ? { app, file, key } : null;
}

/** Finds the file whose property panel contains `el` (falls back to active). */
function fileForElement(app: App, el: HTMLElement): TFile | null {
  let found: TFile | null = null;
  app.workspace.iterateAllLeaves((leaf) => {
    if (found) return;
    const view = leaf.view;
    if (view instanceof MarkdownView && view.file && view.contentEl.contains(el)) {
      found = view.file;
    }
  });
  return found ?? app.workspace.getActiveFile();
}

function openGuarded(
  ctx: FacetPropertyMenuContext,
  pos: { x: number; y: number }
) {
  const reg = registry();
  if (reg.opening || !reg.contributors.length) return;
  reg.opening = true;
  window.setTimeout(() => (reg.opening = false), 100);

  const menu = new Menu();
  for (const contribute of reg.contributors) {
    try {
      contribute(menu, ctx);
    } catch (e) {
      console.error('[facet] property-menu contributor failed', e);
    }
  }
  // On mobile, Menu renders itself as a bottom sheet regardless of position.
  menu.showAtPosition(pos);
}
