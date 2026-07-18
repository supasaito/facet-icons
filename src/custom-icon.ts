/**
 * Custom-image icons: a third kind of icon value, alongside emojis and Lucide
 * ids, that flows through the exact same stored string (frontmatter or
 * `.facet-settings.yaml`) so no storage contract has to change.
 *
 * A custom-image value looks like `facet-img:<file>.png`. The actual PNG lives
 * in a plugin-owned folder inside Obsidian's config dir
 * (`<configDir>/facet-icons/`), which keeps images out of the vault's file
 * explorer and lets them survive a plugin reinstall (unlike the plugin's own
 * data folder). Files are named by a content hash, so re-uploading the same
 * cropped image reuses one file rather than piling up duplicates.
 *
 * Rendering reads the PNG through `adapter.getResourcePath()`, which returns an
 * `app://` URL usable as an <img> src for any path inside the vault/config dir.
 */
import { App, TFolder, normalizePath } from 'obsidian';
import { readAllSections } from './facet-settings';

/** Marker prefix that distinguishes a custom-image value from emoji/Lucide. */
export const IMAGE_PREFIX = 'facet-img:';

/** Edge length (px) of the exported, square PNG. Retina-friendly for any icon size. */
export const EXPORT_SIZE = 256;

export type IconKind = 'empty' | 'image' | 'emoji' | 'lucide';

/**
 * Classifies a stored icon value. Image is checked first because its prefix is
 * ASCII and would otherwise be mistaken for a Lucide id.
 */
export function getIconKind(value: string): IconKind {
  if (!value) return 'empty';
  if (value.startsWith(IMAGE_PREFIX)) return 'image';
  // Lucide ids are pure ASCII; any non-ASCII character means it is an emoji.
  return /[^\x00-\x7F]/.test(value) ? 'emoji' : 'lucide';
}

/** True if the value is a custom-image reference (`facet-img:…`). */
export function isImageIcon(value: string): boolean {
  return value.startsWith(IMAGE_PREFIX);
}

/** Extracts the bare filename from a custom-image value (`''` if not one). */
export function imageFileName(value: string): string {
  return isImageIcon(value) ? value.slice(IMAGE_PREFIX.length) : '';
}

/** The plugin-owned image folder inside Obsidian's config dir. */
export function iconsDir(app: App): string {
  return normalizePath(`${app.vault.configDir}/facet-icons`);
}

/** Absolute-in-vault path to the PNG for a custom-image value (null if invalid). */
export function imagePath(app: App, value: string): string | null {
  const file = imageFileName(value);
  if (!file) return null;
  return normalizePath(`${iconsDir(app)}/${file}`);
}

/**
 * Resolves a custom-image value to an `app://` URL for use as an <img> src, or
 * null if the value is not an image reference.
 */
export function resolveImageSrc(app: App, value: string): string | null {
  const path = imagePath(app, value);
  if (!path) return null;
  return app.vault.adapter.getResourcePath(path);
}

/**
 * FNV-1a hash of the bytes, rendered as an unsigned hex string. Combined with
 * the byte length it names the file; collisions are astronomically unlikely for
 * a personal icon library, and a collision would at worst reuse an identical file.
 */
function hashBytes(bytes: Uint8Array): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < bytes.length; i++) {
    h ^= bytes[i]!;
    // 32-bit FNV prime multiply via shifts to stay in integer range.
    h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
  }
  return h.toString(16).padStart(8, '0') + bytes.length.toString(36);
}

/**
 * Writes a cropped PNG blob into the image folder and returns its stored value
 * (`facet-img:<hash>.png`). Identical bytes reuse the existing file.
 */
export async function saveImage(app: App, blob: Blob): Promise<string> {
  const adapter = app.vault.adapter;
  const dir = iconsDir(app);
  if (!(await adapter.exists(dir))) await adapter.mkdir(dir);

  const bytes = new Uint8Array(await blob.arrayBuffer());
  const file = `${hashBytes(bytes)}.png`;
  const path = normalizePath(`${dir}/${file}`);
  if (!(await adapter.exists(path))) {
    await adapter.writeBinary(path, bytes.buffer as ArrayBuffer);
  }
  return IMAGE_PREFIX + file;
}

/** Lists every saved custom-image icon as stored values, newest-first not guaranteed. */
export async function listImages(app: App): Promise<string[]> {
  const adapter = app.vault.adapter;
  const dir = iconsDir(app);
  if (!(await adapter.exists(dir))) return [];
  const { files } = await adapter.list(dir);
  return files
    .filter((p) => p.toLowerCase().endsWith('.png'))
    .map((p) => IMAGE_PREFIX + (p.split('/').pop() ?? ''));
}

/** Deletes the PNG backing a custom-image value (no-op if absent). */
export async function deleteImage(app: App, value: string): Promise<void> {
  const path = imagePath(app, value);
  if (!path) return;
  const adapter = app.vault.adapter;
  if (await adapter.exists(path)) await adapter.remove(path);
}

/** Recursively collects image filenames referenced by any string in a parsed value. */
function collectFromValue(value: unknown, out: Set<string>): void {
  if (typeof value === 'string') {
    if (isImageIcon(value)) out.add(imageFileName(value));
  } else if (Array.isArray(value)) {
    for (const v of value) collectFromValue(v, out);
  } else if (value && typeof value === 'object') {
    for (const v of Object.values(value)) collectFromValue(v, out);
  }
}

/**
 * Scans the whole vault for custom-image references — note frontmatter under
 * `frontmatterKey`, plus every `.facet-settings.yaml` (folder icons, property
 * icons) — and returns the set of image filenames actually in use.
 */
export async function collectUsedImages(
  app: App,
  frontmatterKey: string
): Promise<Set<string>> {
  const used = new Set<string>();

  for (const file of app.vault.getMarkdownFiles()) {
    const value = app.metadataCache.getFileCache(file)?.frontmatter?.[frontmatterKey];
    if (typeof value === 'string' && isImageIcon(value)) {
      used.add(imageFileName(value));
    }
  }

  // Every folder (plus the vault root, keyed as '') may carry a
  // .facet-settings.yaml holding folder/property icons.
  const adapter = app.vault.adapter;
  const folderPaths = new Set<string>(['']);
  for (const f of app.vault.getAllLoadedFiles()) {
    if (f instanceof TFolder && !f.isRoot()) folderPaths.add(f.path);
  }
  for (const path of folderPaths) {
    const sections = await readAllSections(adapter, path);
    if (sections) collectFromValue(sections, used);
  }

  return used;
}

/**
 * Deletes every saved image not referenced anywhere in the vault. Returns the
 * number of files removed.
 */
export async function deleteOrphans(
  app: App,
  frontmatterKey: string
): Promise<number> {
  const used = await collectUsedImages(app, frontmatterKey);
  const all = await listImages(app);
  let removed = 0;
  for (const value of all) {
    if (!used.has(imageFileName(value))) {
      await deleteImage(app, value);
      removed++;
    }
  }
  return removed;
}
