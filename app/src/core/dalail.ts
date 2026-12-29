/**
 * Dalāʾil al-Khayrāt of Imām Muḥammad ibn Sulaymān al-Jazūlī (d. 870/1465) – the Arabic text, read in Alif with the
 * same layout as the Qurʾān: numbered pieces, transliteration made by the app (core/translit) under each one.
 * The text (assets/dalail/dalail.json) is the classical Arabic, taken from an open copy (github.com/RahmaaEsmail/
 * Dalail-al-khayrat) by scripts/dalail_extract.py. An English translation can be added per piece (`en`) later.
 */
export type DalailItem = { a: string; en?: string } | { h: string };
export type DalailPart = { id: string; sv: string; en: string; ar: string; items: DalailItem[] };

const DATA: DalailPart[] = require('../../assets/dalail/dalail.json');
export const DALAIL: DalailPart[] = DATA;

export const BEFORE = ['opening', 'intention', 'allah', 'prophet'];
export const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
export const AFTER = ['end', 'after'];

export const dalailPart = (id: string) => DALAIL.find(p => p.id === id);
/** The part read today: one a day, Monday first. */
export const todayPart = (d: Date) => DAYS[(d.getDay() + 6) % 7];
/** The part after this one in the order of the book (before, the seven days, after), or null at the end. */
export function nextPart(id: string): string | null {
  const all = [...BEFORE, ...DAYS, ...AFTER];
  const i = all.indexOf(id);
  return i >= 0 && i < all.length - 1 ? all[i + 1] : null;
}
/** How many pieces of text a part has (headings not counted). */
export const pieces = (p: DalailPart) => p.items.filter(x => 'a' in x).length;
