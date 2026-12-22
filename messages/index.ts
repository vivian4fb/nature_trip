import type { Locale } from '@/i18n/locales';
import { deepMerge, type DeepPartial } from '@/i18n/merge';
import en from './en';
import fr from './fr';
import de from './de';
import es from './es';
import pt from './pt';
import pl from './pl';

export type Messages = typeof en;

/* Translations, merged over English so any string not yet translated still shows (in English).
   To add one: create messages/<locale>/ (same files as messages/en/), import it here, add it below,
   then enable the locale in i18n/locales.ts. */
const TRANSLATIONS: Partial<Record<Locale, DeepPartial<Messages>>> = { fr, de, es, pt, pl };

export function loadMessages(locale: Locale): Messages {
  return deepMerge(en, TRANSLATIONS[locale]);
}
