/**
 * Dalāʾil al-Khayrāt of Imām Muḥammad ibn Sulaymān al-Jazūlī (d. 870/1465) – the Arabic text, read in Alif with the
 * same layout as the Qurʾān: numbered pieces, transliteration made by the app (core/translit) under each one.
 * The text (assets/dalail/dalail.json) is the classical Arabic, taken from an open copy (github.com/RahmaaEsmail/
 * Dalail-al-khayrat) by scripts/dalail_extract.py, with al-Wāḥid and al-Aḥad and the eighth part (missing there) from
 * OpenITI. The Names of Allāh have their meanings (en, sv); other pieces can get `en` later.
 */
export type DalailItem = { a: string; en?: string; sv?: string } | { h: string };
// plain: the text has no vowel signs (the eighth part, from OpenITI) – the transliteration is then word by word
export type DalailPart = { id: string; sv: string; en: string; ar: string; plain?: boolean; items: DalailItem[] };

const DATA: DalailPart[] = require('../../assets/dalail/dalail.json');
export const DALAIL: DalailPart[] = DATA;

export const BEFORE = ['opening', 'intention', 'allah', 'prophet'];
export const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
export const EIGHTH = 'mon2'; // the eighth part, read on the second Monday
export const AFTER = ['end', 'after'];
/** The same part in the Muhammadan Way app (app.nurmuhammad.com/app/dalailulkhairat/N/1), with English. */
export const MW: Record<string, number> = { mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6, sun: 7, mon2: 8, opening: 9, intention: 9, allah: 10, prophet: 11 };

export const dalailPart = (id: string) => DALAIL.find(p => p.id === id);
/** The part read today: one a day, Monday first. */
export const todayPart = (d: Date) => DAYS[(d.getDay() + 6) % 7];
/** The part after this one in the order of the book (before, the seven days, after), or null at the end. */
export function nextPart(id: string): string | null {
  const all = [...BEFORE, ...DAYS, EIGHTH, ...AFTER];
  const i = all.indexOf(id);
  return i >= 0 && i < all.length - 1 ? all[i + 1] : null;
}
/** How many pieces of text a part has (headings not counted). */
export const pieces = (p: DalailPart) => p.items.filter(x => 'a' in x).length;
