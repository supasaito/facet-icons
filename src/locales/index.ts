import { LocaleStrings } from './types';
import { en } from './en';
import { ru } from './ru';
import { de } from './de';
import { fr } from './fr';
import { es } from './es';
import { it } from './it';
import { pt } from './pt';
import { ptBR } from './pt-br';
import { nl } from './nl';
import { pl } from './pl';
import { uk } from './uk';
import { cs } from './cs';
import { sv } from './sv';
import { da } from './da';
import { no } from './no';
import { fi } from './fi';
import { tr } from './tr';
import { ar } from './ar';
import { id } from './id';
import { zh } from './zh';
import { zhTW } from './zh-tw';
import { ja } from './ja';
import { ko } from './ko';

/**
 * Registry of available dictionaries, keyed by lowercased locale code.
 * Any Obsidian language not listed here falls back to English.
 * To add a language: create `./<code>.ts` and register it below.
 */
export const LOCALES: Record<string, LocaleStrings> = {
  en,
  ru,
  de,
  fr,
  es,
  it,
  pt,
  'pt-br': ptBR,
  nl,
  pl,
  uk,
  cs,
  sv,
  da,
  no,
  fi,
  tr,
  ar,
  id,
  zh,
  'zh-tw': zhTW,
  ja,
  ko,
};

export { en };
