// Reminders for sunna fasts, blessed nights and the ʿurs days of the Golden Chain. Each comes the evening before
// (the Islamic day begins at Maghrib, so a blessed night begins that same evening). Several on one evening are joined.
// Fasts: Mondays and Thursdays, the White Days (13–15), ʿĀshūrāʾ (9–10 Muḥarram), ʿArafa (9 Dhū al-Ḥijja) and
// 15 Shaʿbān – not in Ramaḍān (fasted anyway), not on the two ʿĪds or the days of tashrīq (11–13 Dhū al-Ḥijja).
import { toHijri, MONTHS } from './hijri';
import { CHAIN } from './chain';

type T = { sv: string; en: string };
export type EventKind = 'fast' | 'night' | 'urs';
export type DayEvent = { day: Date; kind: EventKind; title: T };

const add = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

const NIGHTS: { m: number; d: number; title: T }[] = [
  { m: 1, d: 1, title: { sv: 'nyårsnatten (1 Muḥarram)', en: 'New Year’s night (1 Muḥarram)' } },
  { m: 3, d: 12, title: { sv: 'Mawlid an-Nabī ﷺ', en: 'Mawlid an-Nabī ﷺ' } },
  { m: 7, d: 27, title: { sv: 'al-Isrāʾ wa-l-Miʿrāj', en: 'al-Isrāʾ wa-l-Miʿrāj' } },
  { m: 8, d: 15, title: { sv: 'Laylat al-Barāʾa', en: 'Laylat al-Barāʾa' } },
  { m: 9, d: 27, title: { sv: 'Laylat al-Qadr', en: 'Laylat al-Qadr' } },
  { m: 10, d: 1, title: { sv: 'ʿĪd al-Fiṭr-natten', en: 'the night of ʿĪd al-Fiṭr' } },
  { m: 12, d: 10, title: { sv: 'ʿĪd al-Aḍḥā-natten', en: 'the night of ʿĪd al-Aḍḥā' } },
];

const WD: Record<'sv' | 'en', string[]> = { sv: ['söndag', 'måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };

/** The events of the coming `days` days (from today), in order. */
export function upcomingEvents(now: Date, offset: number, on: { fast: boolean; nights: boolean; urs: boolean }, days = 60): DayEvent[] {
  const out: DayEvent[] = [];
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  for (let i = 0; i <= days; i++) {
    const day = add(start, i), h = toHijri(day, offset), dow = day.getDay();
    if (on.fast && h.m !== 9 && !(h.m === 10 && h.d === 1) && !(h.m === 12 && h.d >= 10 && h.d <= 13)) {
      const special = h.m === 1 && (h.d === 9 || h.d === 10) ? { sv: h.d === 10 ? 'fasta på ʿĀshūrāʾ' : 'fasta dagen före ʿĀshūrāʾ', en: h.d === 10 ? 'the fast of ʿĀshūrāʾ' : 'the fast the day before ʿĀshūrāʾ' }
        : h.m === 12 && h.d === 9 ? { sv: 'fasta på ʿArafa-dagen', en: 'the fast of the Day of ʿArafa' }
        : h.m === 8 && h.d === 15 ? { sv: 'fasta 15 Shaʿbān', en: 'the fast of 15 Shaʿbān' }
        : h.d >= 13 && h.d <= 15 ? { sv: `de vita dagarna – fasta (${h.d} ${MONTHS[h.m - 1].tr})`, en: `the White Days – fast (${h.d} ${MONTHS[h.m - 1].tr})` }
        : dow === 1 || dow === 4 ? { sv: `sunna-fasta (${WD.sv[dow]})`, en: `sunna fast (${WD.en[dow]})` }
        : null;
      if (special) out.push({ day, kind: 'fast', title: special });
    }
    if (on.nights) {
      for (const n of NIGHTS) if (h.m === n.m && h.d === n.d) out.push({ day, kind: 'night', title: n.title });
      // Laylat al-Raghāʾib: the night between the first Thursday and Friday of Rajab → the day is that Friday
      const prev = toHijri(add(day, -1), offset);
      if (dow === 5 && prev.m === 7 && prev.d <= 7) out.push({ day, kind: 'night', title: { sv: 'Laylat al-Raghāʾib', en: 'Laylat al-Raghāʾib' } });
    }
    if (on.urs) {
      for (const s of CHAIN) if (s.urs && s.urs.m === h.m && s.urs.d === h.d) {
        out.push({ day, kind: 'urs', title: { sv: `ʿurs för ${s.name} (nr ${s.n})`, en: `ʿurs of ${s.name} (no. ${s.n})` } });
      }
    }
  }
  return out;
}

/** The reminders to schedule: one per evening (the day before), with all that evening's events in its text. */
export function reminderEvenings(events: DayEvent[], hour: number, minute: number, lang: 'sv' | 'en', now: Date, words: { tonight: string; tomorrow: string }) {
  const by = new Map<string, DayEvent[]>();
  for (const e of events) {
    const k = `${e.day.getFullYear()}-${e.day.getMonth()}-${e.day.getDate()}`;
    by.set(k, [...(by.get(k) ?? []), e]);
  }
  const out: { id: string; at: Date; body: string }[] = [];
  for (const [k, list] of by) {
    const d = list[0].day;
    const at = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1, hour, minute);
    if (at.getTime() <= now.getTime()) continue;
    const nights = list.filter(e => e.kind === 'night').map(e => e.title[lang]);
    const rest = list.filter(e => e.kind !== 'night').map(e => e.title[lang]);
    const parts = [
      nights.length ? words.tonight.replace('{x}', nights.join(', ')) : '',
      rest.length ? words.tomorrow.replace('{x}', rest.join(', ')) : '',
    ].filter(Boolean);
    out.push({ id: `event-${k}`, at, body: parts.join(' · ') });
  }
  return out;
}
