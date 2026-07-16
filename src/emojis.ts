import { emojis } from './emoji-data';
import { t } from './i18n';

/**
 * Raw emoji dataset shape (ported from a standard emoji-mart style dataset):
 *   n = searchable names/keywords, u = unified codepoint(s), v = skin-tone variants.
 */
export type EmojiData = Record<
  string,
  {
    n: string[];
    u: string;
    v?: string[];
  }[]
>;

export interface Emoji {
  /** The rendered native emoji character. */
  char: string;
  /** Searchable keywords (lowercased). */
  keywords: string[];
}

export interface EmojiGroup {
  /** Internal category id from the dataset. */
  id: string;
  /** Human-readable category name shown in the UI. */
  category: string;
  items: Emoji[];
}

/** Dataset category ids in display order; names come from i18n. */
const CATEGORY_ORDER = [
  'smileys_people',
  'animals_nature',
  'food_drink',
  'travel_places',
  'activities',
  'objects',
  'symbols',
  'flags',
];

/** Converts a unified codepoint string (e.g. "1f600" or "1f1e6-1f1e8") to a native character. */
export function unifiedToNative(unified: string): string {
  const codePoints = unified.split('-').map((u) => parseInt(u, 16));
  return String.fromCodePoint(...codePoints);
}

/** Built once at load: dataset transformed into render-ready groups. */
export const EMOJI_GROUPS: EmojiGroup[] = CATEGORY_ORDER.map((id) => ({
  id,
  category: t.categories[id] ?? id,
  items: (emojis[id] ?? []).map((e) => ({
    char: unifiedToNative(e.u),
    keywords: e.n.map((n) => n.toLowerCase()),
  })),
})).filter((group) => group.items.length > 0);

/**
 * Determines whether a stored icon value is an emoji (as opposed to a Lucide icon id).
 * Lucide ids are ASCII kebab-case (e.g. "lucide-rocket" / "rocket"); emojis contain
 * non-ASCII characters. This reliably covers ZWJ sequences, flags and skin-tone modifiers.
 */
export function isEmoji(str: string): boolean {
  if (!str) return false;
  // Lucide ids are pure ASCII; any non-ASCII character means it is an emoji.
  return /[^\u0000-\u007F]/.test(str);
}
