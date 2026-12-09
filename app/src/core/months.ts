// Naqshbandi practices for a Hijri month (so far: Rajab). Sources, summarised in our own words:
//  - naqshbandi.org, "Rajab" (the adab of Rajab from the guidebook of Shaykh Muhammad Hisham Kabbani, and the duʿā of the
//    Saint of Rajab, read three times a day),
//  - Sufi Hub (sufihub.com), "Guide to Rajab, the Month of Allah" (the daily dhikr by ten-day period, fasting, the Rajab prayer).
// Dates are worked out from the app's Hijri calendar (Umm al-Qurā, with the person's ±1 day).
import { fromHijri, HDate, monthLength, toHijri } from './hijri';

type T = { sv: string; en: string };
export type Practice = {
  id: string; ar?: string; tr: string; title: T; count: number; note?: T; src: 'naqshbandi' | 'sufihub';
  /** For a dhikr that changes with the ten-day period: its words for days 1–10, 11–20 and 21–30. */
  byPeriod?: { ar: string; tr: string }[];
  url?: string;                         // a page with the full text (opened inside Alif)
};
export type SpecialKind = 'start' | 'raghaib' | 'urs' | 'white' | 'miraj';
export type MonthPractice = {
  m: number;
  dua: { ar: string; tr: string; meaning: T; note: T };
  daily: Practice[];
  days: { kind: SpecialKind; title: T; note: T }[];
  fasting: T;
  prayer: T;
  sources: { name: string; url: string }[];
};

export const RAJAB_SAINT_URL = 'https://naqshbandi.org/rajab/';
export const SUFIHUB_RAJAB_URL = 'https://sufihub.com/guide-to-rajab-the-month-of-allah/';

const RAJAB: MonthPractice = {
  m: 7,
  dua: {
    ar: 'اللَّهُمَّ بَارِكْ لَنَا فِي رَجَبٍ وَشَعْبَانَ وَبَلِّغْنَا رَمَضَانَ',
    tr: 'Allāhumma bārik lanā fī Rajabin wa Shaʿbān, wa ballighnā Ramaḍān',
    meaning: { sv: 'O Allah, välsigna oss i Rajab och Shaʿbān och låt oss nå Ramaḍān.', en: 'O Allah, bless us in Rajab and Shaʿbān, and let us reach Ramaḍān.' },
    note: { sv: 'Profeten ﷺ sade den när Rajab kom (Musnad Aḥmad; kedjan anses svag, men duʿān läses allmänt).', en: 'The Prophet ﷺ said it when Rajab came (Musnad Aḥmad; the chain is considered weak, but the duʿā is widely read).' },
  },
  daily: [
    { id: 'halim', ar: 'يَا حَلِيمُ', tr: 'Yā Ḥalīm', count: 100, src: 'naqshbandi',
      title: { sv: 'Yā Ḥalīm – O Du Milde', en: 'Yā Ḥalīm – O Forbearing One' },
      note: { sv: 'För att ta bort vrede.', en: 'For removing anger.' } },
    { id: 'hafiz', ar: 'يَا حَفِيظُ', tr: 'Yā Ḥafīẓ', count: 100, src: 'naqshbandi',
      title: { sv: 'Yā Ḥafīẓ – O Du som bevarar', en: 'Yā Ḥafīẓ – O Guardian' },
      note: { sv: 'För att ta bort prövningar.', en: 'For removing affliction.' } },
    { id: 'salawat', ar: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ وَسَلِّمْ', tr: 'Allāhumma ṣalli ʿalā sayyidinā Muḥammadin wa ʿalā āli sayyidinā Muḥammadin wa sallim', count: 100, src: 'naqshbandi',
      title: { sv: 'Ṣalawāt', en: 'Ṣalawāt' },
      note: { sv: 'Som om du stod i Rawḍa framför Profeten ﷺ.', en: 'As if standing in the Rawḍa before the Prophet ﷺ.' } },
    { id: 'istighfar', ar: 'أَسْتَغْفِرُ ٱللَّٰهَ', tr: 'Astaghfiru llāh', count: 70, src: 'naqshbandi',
      title: { sv: 'Istighfār', en: 'Istighfār' } },
    { id: 'saint', tr: 'Duʿā of the Saint of Rajab', count: 3, src: 'naqshbandi', url: RAJAB_SAINT_URL,
      title: { sv: 'Rajab-helgonets duʿā', en: 'Duʿā of the Saint of Rajab' },
      note: { sv: 'Tre gånger om dagen. Texten finns på naqshbandi.org – tryck Öppna duʿān.', en: 'Three times a day. The text is on naqshbandi.org – tap Open the duʿā.' } },
    { id: 'tasbih', tr: '', count: 100, src: 'sufihub',
      title: { sv: 'Dagens tasbīḥ', en: 'Today’s tasbīḥ' },
      note: { sv: 'Byts var tionde dag: 1–10, 11–20 och 21–30 Rajab.', en: 'Changes every ten days: 1–10, 11–20 and 21–30 Rajab.' },
      byPeriod: [
        { ar: 'سُبْحَانَ ٱللَّٰهِ ٱلْحَيِّ ٱلْقَيُّومِ', tr: 'Subḥāna llāhi l-Ḥayyi l-Qayyūm' },
        { ar: 'سُبْحَانَ ٱللَّٰهِ ٱلْأَحَدِ ٱلصَّمَدِ', tr: 'Subḥāna llāhi l-Aḥadi ṣ-Ṣamad' },
        { ar: 'سُبْحَانَ ٱللَّٰهِ ٱلرَّؤُوفِ', tr: 'Subḥāna llāhi r-Raʾūf' },
      ] },
    { id: 'latif', ar: 'يَا لَطِيفُ', tr: 'Yā Laṭīf', count: 100, src: 'sufihub',
      title: { sv: 'Yā Laṭīf – O Du Fine', en: 'Yā Laṭīf – O Subtle One' },
      note: { sv: '100 till 500 gånger.', en: '100 to 500 times.' } },
  ],
  days: [
    { kind: 'start', title: { sv: 'Rajab börjar', en: 'Rajab begins' },
      note: { sv: 'Kvällen före: fasta om du kan, ghusl, två rakʿa och Rajab-helgonets duʿā efter ʿishāʾ.', en: 'The evening before: fast if you can, ghusl, two rakʿas and the Saint of Rajab’s duʿā after ʿishāʾ.' } },
    { kind: 'raghaib', title: { sv: 'Laylat al-Raghāʾib', en: 'Laylat al-Raghāʾib' },
      note: { sv: 'Natten mellan månadens första torsdag och fredag – önskningarnas natt.', en: 'The night between the month’s first Thursday and Friday – the night of wishes.' } },
    { kind: 'urs', title: { sv: 'ʿUrs Mawlānā Shaykh Nāẓim', en: 'ʿUrs of Mawlānā Shaykh Nāẓim' },
      note: { sv: '8 Rajab.', en: '8 Rajab.' } },
    { kind: 'white', title: { sv: 'De vita dagarna', en: 'The White Days' },
      note: { sv: '13–15 Rajab – fastedagar.', en: '13–15 Rajab – days of fasting.' } },
    { kind: 'miraj', title: { sv: 'al-Isrāʾ wa-l-Miʿrāj', en: 'al-Isrāʾ wa-l-Miʿrāj' },
      note: { sv: 'Natten till 27 Rajab – nattresan och himmelsfärden. Fasta på dagen.', en: 'The night before 27 Rajab – the Night Journey and Ascension. Fast during the day.' } },
  ],
  fasting: {
    sv: 'Måndagar och torsdagar, minst en dag i varje tiodagarsperiod, de vita dagarna 13–15 och den 27:e. Fasta inte hela månaden.',
    en: 'Mondays and Thursdays, at least one day in each ten-day period, the White Days 13–15 and the 27th. Do not fast the whole month.',
  },
  prayer: {
    sv: 'Ṣalāt Rajab: 30 rakʿa under månaden – de första tio kvällen före 1 Rajab, resten fram till månadens slut.',
    en: 'Ṣalāt Rajab: 30 rakʿas during the month – the first ten on the evening before 1 Rajab, the rest by the end of the month.',
  },
  sources: [
    { name: 'naqshbandi.org – Rajab', url: RAJAB_SAINT_URL },
    { name: 'Sufi Hub – Guide to Rajab', url: SUFIHUB_RAJAB_URL },
  ],
};

export const MONTH_PRACTICES: Record<number, MonthPractice> = { 7: RAJAB };

/** Words for a dhikr on a given day of the month (for one that changes with the ten-day period). */
export function wordsFor(p: Practice, day: number): { ar?: string; tr: string } {
  if (!p.byPeriod) return { ar: p.ar, tr: p.tr };
  return p.byPeriod[Math.min(2, Math.floor((Math.max(1, day) - 1) / 10))];
}

/** The month whose practices to show: the current Hijri month, or the next one when it begins within `ahead` days. */
export function practiceMonth(now: Date, offset = 0, ahead = 2): { p: MonthPractice; y: number; days: number } | null {
  const h = toHijri(now, offset);
  if (MONTH_PRACTICES[h.m]) return { p: MONTH_PRACTICES[h.m], y: h.y, days: 0 };
  const nm = h.m === 12 ? 1 : h.m + 1, ny = h.m === 12 ? h.y + 1 : h.y;
  if (!MONTH_PRACTICES[nm]) return null;
  const start = fromHijri({ y: ny, m: nm, d: 1 }, offset);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((start.getTime() - today.getTime()) / 86400000);
  return days >= 0 && days <= ahead ? { p: MONTH_PRACTICES[nm], y: ny, days } : null;
}

/** The Gregorian dates of the special days in a year's month. `night` = the evening the night begins (before the day). */
export function specialDates(m: number, y: number, offset = 0): Record<SpecialKind, { from: Date; to?: Date; night?: Date }> {
  const at = (d: number) => fromHijri({ y, m, d } as HDate, offset);
  const day = (dt: Date, n: number) => new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + n);
  // The first Thursday of the month; its night is the evening of that Thursday (the night to Friday).
  let thu = at(1);
  while (thu.getDay() !== 4) thu = day(thu, 1);
  const last = monthLength(y, m);
  return {
    start: { from: at(1), night: day(at(1), -1) },
    raghaib: { from: thu, night: thu },
    urs: { from: at(8) },
    white: { from: at(13), to: at(Math.min(15, last)) },
    miraj: { from: at(27), night: day(at(27), -1) },
  };
}
