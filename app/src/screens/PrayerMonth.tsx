import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text as RNText, View } from 'react-native';
import { RolePicture } from '../today';
import { useApp } from '../store';
import { usePrayer } from '../prayer';
import { hhmm, PRAYERS, PRAYER_TR, PrayerDay, PrayerName, prayerNow, ymd } from '../core/prayer';
import { fromHijri, MONTHS, toHijri } from '../core/hijri';
import { Header, Screen, Text } from '../ui';

const MONTH: Record<'sv' | 'en', string[]> = {
  sv: ['Januari', 'Februari', 'Mars', 'April', 'Maj', 'Juni', 'Juli', 'Augusti', 'September', 'Oktober', 'November', 'December'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
const WD: Record<'sv' | 'en', string[]> = { sv: ['Sön', 'Mån', 'Tis', 'Ons', 'Tor', 'Fre', 'Lör'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] };
const ROW = 50;

/**
 * The prayer times of a whole month, day by day (‹ › change month). Today is marked and scrolled to.
 * The prayer whose time it is has a gold box with "now" and the next one a thin gold border (after ʿIshāʾ: tomorrow's Fajr).
 * Tap the month's name to switch between the Gregorian month and the Hijri month (kept for next time).
 */
export default function PrayerMonthScreen({ onBack }: { onBack: () => void }) {
  const { t, theme, lang, place, school, prayerMonthHijri: hijri, setPrefs, prayerMonthImg } = useApp();
  const { monthDays, now, hijriOffset } = usePrayer();
  const [ym, setYm] = useState(() => ({ y: now.getFullYear(), m: now.getMonth() + 1 }));
  const [hm, setHm] = useState(() => { const h = toHijri(now, hijriOffset); return { y: h.y, m: h.m }; });
  const [days, setDays] = useState<{ date: Date; day: PrayerDay }[] | null>(null);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const todayKey = ymd(now);

  // The dates to show: a Gregorian month, or a Hijri month (which runs over two Gregorian months).
  const dates = React.useMemo(() => {
    const out: Date[] = [];
    if (!hijri) {
      const n = new Date(ym.y, ym.m, 0).getDate();
      for (let i = 1; i <= n; i++) out.push(new Date(ym.y, ym.m - 1, i));
    } else {
      let d = fromHijri({ y: hm.y, m: hm.m, d: 1 }, hijriOffset);
      // Make sure we start on the 1st as the app's calendar counts it (±1 day near the edges)
      while (toHijri(d, hijriOffset).d !== 1 && toHijri(d, hijriOffset).m === hm.m) d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
      if (toHijri(d, hijriOffset).m !== hm.m) d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
      for (let i = 0; i < 31; i++) {
        const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
        const h = toHijri(x, hijriOffset);
        if (h.m !== hm.m || h.y !== hm.y) break;
        out.push(x);
      }
    }
    return out;
  }, [hijri, ym.y, ym.m, hm.y, hm.m, hijriOffset]);

  useEffect(() => {
    let live = true;
    setDays(null);
    if (!dates.length) { setDays([]); return; }
    const months = [...new Set(dates.map(d => `${d.getFullYear()}-${d.getMonth() + 1}`))];
    Promise.all(months.map(k => { const [y, m] = k.split('-').map(Number); return monthDays(y, m); }))
      .then(lists => {
        const by: Record<string, PrayerDay> = {};
        for (const l of lists) for (const d of l) by[d.date] = d;
        if (live) setDays(dates.filter(d => by[ymd(d)]).map(d => ({ date: d, day: by[ymd(d)] })));
      })
      .catch(() => { if (live) setDays([]); });
    return () => { live = false; };
  }, [dates, monthDays]);

  // Open at today (a few rows above it) when the shown month is this month.
  useEffect(() => {
    if (!days) return;
    const i = days.findIndex(d => d.day.date === todayKey);
    const y = i > 2 ? (i - 2) * ROW : 0;
    setTimeout(() => scroll.current?.scrollTo({ y, animated: false }), 0);
  }, [days, todayKey]);

  const step = (n: number) => {
    if (hijri) setHm(({ y, m }) => { const k = y * 12 + (m - 1) + n; return { y: Math.floor(k / 12), m: (k % 12) + 1 }; });
    else setYm(({ y, m }) => { const d = new Date(y, m - 1 + n, 1); return { y: d.getFullYear(), m: d.getMonth() + 1 }; });
  };
  // Switching keeps the place in time: the Hijri month of the shown Gregorian month (its middle), or the other way round.
  const toggle = () => {
    if (!hijri) { const h = toHijri(new Date(ym.y, ym.m - 1, 15), hijriOffset); setHm({ y: h.y, m: h.m }); }
    else { const d = fromHijri({ y: hm.y, m: hm.m, d: 15 }, hijriOffset); setYm({ y: d.getFullYear(), m: d.getMonth() + 1 }); }
    setPrefs({ prayerMonthHijri: !hijri });
  };
  const short = (d: Date) => `${d.getDate()} ${MONTH[lang][d.getMonth()].slice(0, 3).toLowerCase()}`;
  let title: string, span: string;
  if (!hijri) {
    const first = toHijri(new Date(ym.y, ym.m - 1, 1), hijriOffset), last = toHijri(new Date(ym.y, ym.m, 0), hijriOffset);
    title = `${MONTH[lang][ym.m - 1]} ${ym.y}`;
    span = first.m === last.m ? `${MONTHS[first.m - 1].tr} ${first.y}` : `${MONTHS[first.m - 1].tr} – ${MONTHS[last.m - 1].tr} ${last.y}`;
  } else {
    title = `${MONTHS[hm.m - 1].tr} ${hm.y}`;
    const a = dates[0], b = dates[dates.length - 1];
    span = a && b ? `${short(a)}${a.getFullYear() !== b.getFullYear() ? ` ${a.getFullYear()}` : ''} – ${short(b)} ${b.getFullYear()}` : '';
  }

  // Which row and prayer is now, and which is next. After ʿIshāʾ the next one is tomorrow's Fajr (on the next row),
  // and before Fajr the prayer whose time it is is yesterday's ʿIshāʾ (on the row above).
  const mark: Record<string, { cur?: PrayerName; next?: PrayerName }> = {};
  const todayRow = days?.find(x => x.day.date === todayKey);
  if (todayRow) {
    const mins = now.getHours() * 60 + now.getMinutes();
    const pn = prayerNow(mins, todayRow.day);
    const yKey = ymd(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
    const tKey = ymd(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1));
    if (pn.cur) mark[todayKey] = { cur: pn.cur };
    else if (mins < todayRow.day.times.fajr) mark[yKey] = { cur: 'isha' };
    if (pn.next) mark[todayKey] = { ...mark[todayKey], next: pn.next };
    else mark[tKey] = { ...mark[tKey], next: 'fajr' };
  }

  const navBtn = (label: string, n: number, a11y: string) => (
    <Pressable accessibilityRole="button" accessibilityLabel={a11y} onPress={() => step(n)} hitSlop={6}
      style={({ pressed }) => ({ width: 40, height: 40, borderRadius: 12, borderWidth: 1, borderColor: theme.primary + '88', backgroundColor: theme.chip, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.7 : 1 })}>
      <Text style={{ fontSize: 20, color: theme.primary, fontWeight: '700' }}>{label}</Text>
    </Pressable>
  );
  const cell = { flex: 1, textAlign: 'center' as const, fontVariant: ['tabular-nums' as const] };

  return (
    <Screen>
      <Header title={t.monthTimesTitle} sub={`${place.name} · Muslim World League · ʿaṣr ${school === 'hanafi' ? 'Ḥanafī' : t.asrStandard}`} onBack={onBack} />
      {/* Own picture (Settings › Pictures): a lower band here, so the table keeps its room */}
      <RolePicture id={prayerMonthImg} small />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: theme.card, borderRadius: 18, borderWidth: 1, borderColor: theme.line, padding: 8 }}>
        {navBtn('‹', -1, t.monthTimesPrev)}
        <Pressable accessibilityRole="button" accessibilityLabel={`${title} · ${hijri ? t.monthTimesToGreg : t.monthTimesToHijri}`} onPress={toggle}
          style={({ pressed }) => ({ flex: 1, alignItems: 'center', paddingVertical: 2, borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', borderColor: theme.primary + '66', opacity: pressed ? 0.7 : 1 })}>
          <Text style={{ fontSize: 17, fontWeight: '700', color: theme.ink }}>{title}</Text>
          <Text style={{ fontSize: 12, color: theme.primary }}>{span}</Text>
        </Pressable>
        {navBtn('›', 1, t.monthTimesNext)}
      </View>

      <View style={{ flex: 1, borderRadius: 16, borderWidth: 1, borderColor: theme.line, overflow: 'hidden', backgroundColor: theme.card }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: theme.primary + '55', backgroundColor: theme.chip }}>
          <View style={{ width: 46 }} />
          {PRAYERS.map(k => (
            <RNText key={k} numberOfLines={1} style={[cell, { fontSize: 10.5, fontWeight: '700', color: k === 'sunrise' ? theme.muted : theme.primary }]}>{PRAYER_TR[k]}</RNText>
          ))}
        </View>
        {!days ? <ActivityIndicator color={theme.primary} style={{ marginTop: 24 }} /> : (
          <ScrollView ref={scroll} showsVerticalScrollIndicator={false}>
            {days.map(({ date, day: d }, i) => {
              const today = d.date === todayKey, fri = date.getDay() === 5;
              const h = toHijri(date, hijriOffset);
              const big = hijri ? h.d : date.getDate();
              const small = hijri ? short(date) : h.d === 1 ? MONTHS[h.m - 1].tr.split(' ')[0] : String(h.d);
              const pn = mark[d.date] ?? {};
              return (
                <View key={d.date} accessible accessibilityLabel={`${date.getDate()} ${MONTH[lang][date.getMonth()]} · ${h.d} ${MONTHS[h.m - 1].tr} · ${WD[lang][date.getDay()]} · ${PRAYERS.map(k => `${PRAYER_TR[k]} ${hhmm(d.times[k])}${k === pn.cur ? ` (${t.monthTimesNow})` : k === pn.next ? ` (${t.monthTimesNextPrayer})` : ''}`).join(', ')}`}
                  style={{ height: ROW, flexDirection: 'row', alignItems: 'center', backgroundColor: today ? theme.primary + '24' : i % 2 ? theme.bg : 'transparent',
                    borderTopWidth: today ? 1 : 0, borderBottomWidth: 1, borderColor: today ? theme.primary : theme.line }}>
                  <View style={{ width: 46, alignItems: 'center' }}>
                    <RNText style={{ fontSize: 14, fontWeight: '700', color: today ? theme.primary : theme.ink, lineHeight: 16 }}>{big}</RNText>
                    <RNText style={{ fontSize: 10, fontWeight: fri ? '700' : '400', color: fri ? theme.primary : theme.muted, lineHeight: 12 }}>{WD[lang][date.getDay()]}</RNText>
                    <RNText numberOfLines={1} style={{ fontSize: 8.5, color: theme.muted, opacity: 0.8, lineHeight: 11 }}>{small}</RNText>
                  </View>
                  {PRAYERS.map(k => {
                    const txt = <RNText style={[cell, { flex: 0, fontSize: 13, fontWeight: k === pn.cur ? '800' : k === 'sunrise' ? '400' : '600', color: k === pn.cur ? theme.onPrimary : k === 'sunrise' ? theme.muted : theme.ink }]}>{hhmm(d.times[k])}</RNText>;
                    if (k === pn.cur) return (
                      <View key={k} style={{ flex: 1, alignItems: 'center' }}>
                        <View style={{ alignItems: 'center', paddingHorizontal: 4, paddingVertical: 2, borderRadius: 8, backgroundColor: theme.primary }}>
                          {txt}
                          <RNText style={{ fontSize: 8.5, fontWeight: '800', color: theme.onPrimary, lineHeight: 10, letterSpacing: 0.5 }}>{t.monthTimesNow.toUpperCase()}</RNText>
                        </View>
                      </View>
                    );
                    if (k === pn.next) return (
                      <View key={k} style={{ flex: 1, alignItems: 'center' }}>
                        <View style={{ paddingHorizontal: 3, paddingVertical: 3, borderRadius: 8, borderWidth: 1, borderColor: theme.primary }}>{txt}</View>
                      </View>
                    );
                    return <View key={k} style={{ flex: 1, alignItems: 'center' }}>{txt}</View>;
                  })}
                </View>
              );
            })}
          </ScrollView>
        )}
      </View>
      <Text style={{ fontSize: 11.5, color: theme.muted, textAlign: 'center' }}>{t.monthTimesSource}</Text>
    </Screen>
  );
}
