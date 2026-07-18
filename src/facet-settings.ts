/**
 * Generic, dependency-free helper for per-folder plugin settings stored in a
 * hidden, hand-editable YAML file that "travels" with the folder.
 *
 * The file is named `.facet-settings.yaml` and is namespaced at the top level,
 * one section per plugin/feature:
 *
 *   propertyIcons:        # owned by facet-icons
 *     author: 👤
 *   colors:               # owned by some future facet-* plugin
 *     accent: "#e91e63"
 *
 * Each plugin only ever reads/writes its own top-level section, and writes are
 * read-modify-write on the whole file so foreign sections always survive. This
 * module knows nothing about icons — it is meant to be lifted verbatim into any
 * future facet-* plugin (its only imports are from the Obsidian API).
 *
 * Files beginning with a dot are ignored by Obsidian's vault index (no `TFile`,
 * absent from `metadataCache`), so all access goes through the raw filesystem
 * `DataAdapter` rather than the `Vault`/`TFile` API.
 */
import {
  DataAdapter,
  Vault,
  EventRef,
  parseYaml,
  stringifyYaml,
  normalizePath,
  debounce,
} from 'obsidian';

/** Basename of the per-folder settings file. */
export const FACET_SETTINGS_FILE = '.facet-settings.yaml';

/** Resolves the settings-file path for a folder (`''` means the vault root). */
function settingsPath(folderPath: string): string {
  return folderPath
    ? normalizePath(`${folderPath}/${FACET_SETTINGS_FILE}`)
    : FACET_SETTINGS_FILE;
}

/**
 * Ordered chain of ancestor folders for a file path, from the vault root down
 * to the file's immediate parent, e.g. `A/B/note.md` → `['', 'A', 'A/B']`.
 */
export function folderChainForFile(filePath: string): string[] {
  const chain: string[] = [''];
  const slash = filePath.lastIndexOf('/');
  if (slash === -1) return chain;

  const dir = filePath.slice(0, slash);
  let acc = '';
  for (const part of dir.split('/')) {
    acc = acc ? `${acc}/${part}` : part;
    chain.push(acc);
  }
  return chain;
}

/** Reads and parses the whole settings file for a folder (null if absent/invalid). */
async function readFile(
  adapter: DataAdapter,
  path: string
): Promise<Record<string, unknown> | null> {
  try {
    if (!(await adapter.exists(path))) return null;
    const parsed = parseYaml(await adapter.read(path));
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    // Malformed YAML / read error: behave as "no settings" rather than throw.
    return null;
  }
}

/**
 * Reads and parses the whole settings file for a folder (null if absent/invalid).
 * Exposes every namespace at once — useful for cross-cutting scans (e.g. finding
 * which custom-image icons any section references).
 */
export async function readAllSections(
  adapter: DataAdapter,
  folderPath: string
): Promise<Record<string, unknown> | null> {
  return readFile(adapter, settingsPath(folderPath));
}

/** Reads one namespace section for a folder, or null if the section is absent. */
export async function readSection<T extends object>(
  adapter: DataAdapter,
  folderPath: string,
  namespace: string
): Promise<T | null> {
  const obj = await readFile(adapter, settingsPath(folderPath));
  const section = obj?.[namespace];
  return section && typeof section === 'object' ? (section as T) : null;
}

/**
 * Computes the effective section for a file by walking its ancestor folders.
 * With `merge: true`, sections from root → parent are shallow-merged (the
 * deeper folder wins). With `merge: false`, only the nearest folder that
 * defines the section is used.
 */
export async function resolveSection<T extends object>(
  adapter: DataAdapter,
  filePath: string,
  namespace: string,
  opts: { merge: boolean }
): Promise<T> {
  const folders = folderChainForFile(filePath);

  if (!opts.merge) {
    for (let i = folders.length - 1; i >= 0; i--) {
      const section = await readSection<T>(adapter, folders[i]!, namespace);
      if (section) return section;
    }
    return {} as T;
  }

  const merged = {} as T;
  for (const folder of folders) {
    const section = await readSection<T>(adapter, folder, namespace);
    if (section) Object.assign(merged, section);
  }
  return merged;
}

/**
 * Writes one namespace section for a folder without touching other sections.
 * Passing `null` (or an empty object) removes the section; when the file ends
 * up empty it is deleted rather than left as an empty stub.
 */
export async function writeSection(
  adapter: DataAdapter,
  folderPath: string,
  namespace: string,
  data: object | null
): Promise<void> {
  const path = settingsPath(folderPath);
  const obj = (await readFile(adapter, path)) ?? {};

  const isEmpty =
    data == null || (typeof data === 'object' && Object.keys(data).length === 0);
  if (isEmpty) {
    delete obj[namespace];
  } else {
    obj[namespace] = data;
  }

  if (Object.keys(obj).length === 0) {
    if (await adapter.exists(path)) await adapter.remove(path);
    return;
  }
  await adapter.write(path, stringifyYaml(obj));
}

/**
 * Watches the whole vault for changes to any `.facet-settings.yaml`, invoking
 * `cb` (debounced) with the changed path. Wraps the undocumented `raw` vault
 * event, which — unlike the typed events — also fires for dotfiles. Guarded:
 * if the event is ever removed this simply never fires, and callers should
 * still refresh on ordinary workspace events.
 */
export function onSettingsChanged(
  vault: Vault,
  cb: (path: string) => void
): EventRef {
  const debounced = debounce((path: string) => cb(path), 300, false);
  // `raw` is not in the public event typings, hence the cast.
  return (vault as unknown as {
    on(name: string, cb: (path: string) => void): EventRef;
  }).on('raw', (path: string) => {
    if (path.split('/').pop() === FACET_SETTINGS_FILE) debounced(path);
  });
}
