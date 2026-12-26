import { MONTH_PRACTICES, practiceMonth, specialDates, wordsFor } from '../src/core/months';
import { toHijri } from '../src/core/hijri';
const ok = (c: unknown, m: string) => { if (!c) { console.error('FAIL', m); process.exit(1); } };
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const rajab = MONTH_PRACTICES[7];
ok(rajab && rajab.daily.length >= 5, 'Rajab has daily practices');
ok(new Set(rajab.daily.map(p => p.id)).size === rajab.daily.length, 'ids are unique');
ok(rajab.daily.every(p => p.count > 0 && p.title.sv && p.title.en), 'counts and titles');
// The app's calendar shifted to Umm al-Qurā: 1 Rajab 1448 = Thu 10 Dec 2026
const off = [-1, 0, 1].find(o => { const h = toHijri(new Date(2026, 11, 10), o); return h.m === 7 && h.d === 1; })!;
ok(off !== undefined, 'an offset gives 1 Rajab on 10 Dec 2026');
const d = specialDates(rajab, 1448, off);
ok(iso(d.start.from) === '2026-12-10', `1 Rajab ${iso(d.start.from)}`);
ok(d.raghaib.night!.getDay() === 4 && iso(d.raghaib.night!) === '2026-12-10', `Raghāʾib night ${iso(d.raghaib.night!)}`);
ok(iso(d.urs.from) === '2026-12-17', `8 Rajab ${iso(d.urs.from)}`);
ok(iso(d.white.from) === '2026-12-22' && iso(d.white.to!) === '2026-12-24', 'white days 22–24 Dec');
ok(iso(d.miraj.from) === '2027-01-05' && iso(d.miraj.night!) === '2027-01-04', `27 Rajab ${iso(d.miraj.from)}`);
// The card: two days ahead, during the month, not after
ok(practiceMonth(new Date(2026, 11, 8), off)?.days === 2, '2 days before');
ok(practiceMonth(new Date(2026, 11, 9), off)?.days === 1, '1 day before');
ok(practiceMonth(new Date(2026, 11, 20), off)?.days === 0, 'during Rajab');
ok(practiceMonth(new Date(2026, 11, 5), off) === null, 'not 5 days before');
ok(practiceMonth(new Date(2027, 0, 12), off)?.p.m === 8, 'Shaʿbān after Rajab');
ok(practiceMonth(new Date(2026, 9, 20), off) === null, 'nothing in Jumādā al-Ūlā');
// The tasbīḥ changes with the ten-day period
const tas = rajab.daily.find(p => p.byPeriod)!;
ok(wordsFor(tas, 1).tr.includes('Qayyūm') && wordsFor(tas, 15).tr.includes('Ṣamad') && wordsFor(tas, 30).tr.includes('Raʾūf'), 'tasbīḥ by period');
// Every month: the special days get dates inside (or just before) their month
import('../src/core/hijri').then(({ toHijri }) => {
  for (const [m, p] of Object.entries(MONTH_PRACTICES)) {
    for (const y of [1448, 1449]) {
      const ds = specialDates(p, y, off);
      for (const s of p.days) {
        const v = ds[s.id];
        ok(v && v.from instanceof Date && !isNaN(v.from.getTime()), `${m}/${s.id} has a date`);
        const h = toHijri(v.from, off);
        ok(s.at === 0 ? h.m !== Number(m) : h.m === Number(m), `${m}/${s.id} in month (${h.d}/${h.m})`);
        if (v.to) ok(v.to.getTime() >= v.from.getTime(), `${m}/${s.id} span`);
      }
      ok(new Set(p.days.map(s => s.id)).size === p.days.length && new Set(p.daily.map(s => s.id)).size === p.daily.length, `${m} ids unique`);
    }
  }
  // Shaʿbān 1448: Laylat al-Barāʾa the evening of Fri 22 Jan 2027; Ṣafar 1448: the last Wednesday
  const sb = specialDates(MONTH_PRACTICES[8], 1448, off);
  ok(iso(sb.baraah.night!) === '2027-01-22' && iso(sb.fifteen.from) === '2027-01-23', `Barāʾa ${iso(sb.baraah.night!)}`);
  const sf = specialDates(MONTH_PRACTICES[2], 1448, off).lastwed.from;
  ok(sf.getDay() === 3, 'last Wednesday of Ṣafar is a Wednesday');
  console.log('months: all ok');
});
