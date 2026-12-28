import React, { useState } from 'react';
import { Pressable, ScrollView, Vibration, View } from 'react-native';
import { RolePicture } from '../today';
import { useApp } from '../store';
import { usePrayer } from '../prayer';
import { Route } from '../nav';
import { MONTHS, toHijri } from '../core/hijri';
import { hijriMonthDates, MONTH_PRACTICES, Practice, practiceMonth, specialDates, wordsFor } from '../core/months';
import { dayKey } from '../core/awrad';
import { shortDate } from '../dates';
import { Arabic, Body, Card, Header, Label, Screen, SmallBtn, Text } from '../ui';

const WEEKDAY: Record<'sv' | 'en', string[]> = {
  sv: ['sön', 'mån', 'tis', 'ons', 'tors', 'fre', 'lör'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
};

function Counter({ p, day, n, onTap, onReset, onOpen, onSurah, active }: { p: Practice; day: number; n: number; onTap: () => void; onReset: () => void; onOpen?: () => void; onSurah?: () => void; active: boolean }) {
  const { t, theme, lang, showTranslation } = useApp();
  const w = wordsFor(p, day);
  const done = n >= p.count;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${p.title[lang]} ${n}/${p.count}`} onPress={onTap} disabled={!active}
      style={({ pressed }) => ({ backgroundColor: theme.card, borderRadius: 22, borderWidth: 1, borderColor: done ? theme.good : theme.line, padding: 16, gap: 8, opacity: pressed ? 0.85 : 1 })}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Text style={{ flex: 1, fontSize: 16, fontWeight: '700', color: theme.ink }}>{p.title[lang]}</Text>
        {/* Hold the counter itself to reset it, as in Daily Awrad */}
        <Pressable accessibilityRole="button" accessibilityLabel={`${n} / ${p.count} · ${t.holdToReset}`} onPress={onTap} onLongPress={onReset} delayLongPress={600} hitSlop={6} disabled={!active}
          style={{ minWidth: 74, paddingHorizontal: 10, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? theme.good : theme.chip }}>
          <Text style={{ fontSize: 14, fontWeight: '700', color: done ? theme.onPrimary : theme.ink }}>{!active ? `× ${p.count}` : done ? `✓ ${p.count}` : `${n} / ${p.count}`}</Text>
        </Pressable>
      </View>
      {w.ar ? <Arabic size={26}>{w.ar}</Arabic> : null}
      {w.tr && w.ar ? <Text selectable style={{ fontSize: 15, lineHeight: 22, color: theme.accent, fontWeight: '500' }}>{w.tr}</Text> : null}
      {p.note && showTranslation ? <Text style={{ fontSize: 13, lineHeight: 19, color: theme.muted }}>{p.note[lang]}</Text> : null}
      {onOpen || onSurah ? <View style={{ flexDirection: 'row', gap: 8 }}>{onOpen ? <SmallBtn title={t.monthOpenDua} onPress={onOpen} /> : null}{onSurah ? <SmallBtn title={t.monthOpenSurah} onPress={onSurah} /> : null}</View> : null}
    </Pressable>
  );
}

/**
 * The month's practices (Naqshbandi), one Hijri month at a time: ‹ › browse all twelve, so you see what is recited
 * each month. Opens at the current month (or the coming one, from two days before). The counters work in the month
 * that is going on; other months show what is done and when.
 */
export default function MonthScreen({ onBack, go }: { onBack: () => void; go: (r: Route) => void }) {
  const { t, theme, lang, monthDay, monthCounts, setPrefs, monthImg } = useApp();
  const { now, hijriOffset } = usePrayer();
  const h = toHijri(now, hijriOffset);
  const [hm, setHm] = useState(() => { const c = practiceMonth(now, hijriOffset); return c ? { y: c.y, m: c.p.m } : { y: h.y, m: h.m }; });
  const p = MONTH_PRACTICES[hm.m];
  const inMonth = h.m === hm.m && h.y === hm.y;
  const day = inMonth ? h.d : 1;
  const month = MONTHS[hm.m - 1];
  const today = dayKey(now);
  const counts = monthDay === today ? monthCounts : {};
  const set = (id: string, v: number) => setPrefs({ monthDay: today, monthCounts: { ...counts, [id]: Math.max(0, v) } });
  const span = hijriMonthDates(hm.y, hm.m, hijriOffset);
  const dates = p ? specialDates(p, hm.y, hijriOffset) : {};
  const d = (x: Date) => `${WEEKDAY[lang][x.getDay()]} ${shortDate(x, lang)}`;
  const dateText = (k: string) => {
    const v = dates[k];
    if (!v) return '';
    if (v.to) return `${d(v.from)} – ${d(v.to)}`;
    if (v.night) {
      const next = new Date(v.night.getFullYear(), v.night.getMonth(), v.night.getDate() + 1);
      return t.monthNightTo.replace('{a}', d(v.night)).replace('{b}', d(next));
    }
    return d(v.from);
  };
  const open = (url: string, title: string) => go({ name: 'article', url, title });
  const step = (n: number) => setHm(({ y, m }) => { const k = y * 12 + (m - 1) + n; return { y: Math.floor(k / 12), m: (k % 12) + 1 }; });
  const startDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const until = span[0] ? Math.round((span[0].getTime() - startDay.getTime()) / 86400000) : 0;
  const when = inMonth ? t.monthDayOf.replace('{d}', String(h.d)).replace('{m}', month.tr) : until > 0 ? t.monthBeginsIn.replace('{n}', String(until)) : '';
  const range = span.length ? `${shortDate(span[0], lang)} – ${shortDate(span[span.length - 1], lang)} ${span[span.length - 1].getFullYear()}` : '';
  const navBtn = (label: string, n: number, a11y: string) => (
    <Pressable accessibilityRole="button" accessibilityLabel={a11y} onPress={() => step(n)} hitSlop={6}
      style={({ pressed }) => ({ width: 40, height: 40, borderRadius: 12, borderWidth: 1, borderColor: theme.primary + '88', backgroundColor: theme.chip, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.7 : 1 })}>
      <Text style={{ fontSize: 20, color: theme.primary, fontWeight: '700' }}>{label}</Text>
    </Pressable>
  );

  return (
    <Screen>
      <Header title={month.tr} sub={`${t.monthSub} · ${hm.y} AH`} onBack={onBack} />
      <ScrollView style={{ marginHorizontal: -16 }} contentContainerStyle={{ gap: 12, paddingBottom: 12, paddingHorizontal: 16 }} showsVerticalScrollIndicator={false}>
        {/* Own picture (Settings › Pictures › The month’s practices) above the month, then ‹ month › – they scroll with the page */}
        <RolePicture id={monthImg} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: theme.card, borderRadius: 18, borderWidth: 1, borderColor: theme.line, padding: 8 }}>
          {navBtn('‹', -1, t.monthPrev)}
          <View style={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ fontSize: 17, fontWeight: '700', color: theme.ink }}>{`${month.tr} ${hm.y}`}</Text>
            <Text style={{ fontSize: 12, color: theme.primary }}>{[range, when].filter(Boolean).join(' · ')}</Text>
          </View>
          {navBtn('›', 1, t.monthNext)}
        </View>
        {/* Twelve dots: the month shown in gold, months with practices in green */}
        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 5, marginTop: -6 }}>
          {MONTHS.map((_, i) => (
            <View key={i} style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: i + 1 === hm.m ? theme.primary : MONTH_PRACTICES[i + 1] ? theme.good : theme.line }} />
          ))}
        </View>
        {!p ? (
          <Card style={{ gap: 6 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: theme.ink }}>{t.monthNone}</Text>
            <Body muted>{t.monthNoneSub}</Body>
          </Card>
        ) : <>
          {p.intro ? <Card><Body muted>{p.intro[lang]}</Body></Card> : null}
          {p.dua ? (
            <Card style={{ gap: 8 }}>
              <Arabic size={26} color={theme.primary}>{p.dua.ar}</Arabic>
              <Text selectable style={{ fontSize: 15, lineHeight: 22, color: theme.accent, fontWeight: '500' }}>{p.dua.tr}</Text>
              <Body muted>{p.dua.meaning[lang]}</Body>
              <Text style={{ fontSize: 12, lineHeight: 17, color: theme.muted, fontStyle: 'italic' }}>{p.dua.note[lang]}</Text>
            </Card>
          ) : null}

          {p.daily.length ? <>
            <Label>{t.monthDaily.replace('{m}', month.tr)}</Label>
            <Text style={{ fontSize: 12.5, color: theme.muted, lineHeight: 18 }}>{inMonth ? t.monthDailyHelp : t.monthDailyLater}</Text>
            {p.daily.filter(x => !inMonth || !x.from || day >= x.from).map(x => {
              const n = counts[x.id] ?? 0;
              return (
                <Counter key={x.id} p={x} day={day} n={n} active={inMonth}
                  onTap={() => set(x.id, n >= x.count ? n : n + 1)}
                  onReset={() => { if (n > 0) { Vibration.vibrate(40); set(x.id, 0); } }}
                  onOpen={x.url ? () => open(x.url!, x.title[lang]) : undefined}
                  onSurah={x.surah ? () => go({ name: 'surah', n: x.surah! }) : undefined} />
              );
            })}
          </> : null}

          {p.days.length ? <>
            <Label>{t.monthSpecial}</Label>
            <Card style={{ gap: 12 }}>
              {p.days.map(s => (
                <View key={s.id} style={{ gap: 2 }}>
                  <View style={{ flexDirection: 'row', gap: 8, alignItems: 'baseline', flexWrap: 'wrap' }}>
                    <Text style={{ fontSize: 15, fontWeight: '700', color: theme.ink }}>{s.title[lang]}</Text>
                    <Text style={{ fontSize: 13, fontWeight: '700', color: theme.primary }}>{dateText(s.id)}</Text>
                  </View>
                  <Text style={{ fontSize: 13, lineHeight: 19, color: theme.muted }}>{s.note[lang]}</Text>
                  {s.surah ? <View style={{ flexDirection: 'row', marginTop: 4 }}><SmallBtn title={t.monthOpenSurah} onPress={() => go({ name: 'surah', n: s.surah! })} /></View> : null}
                </View>
              ))}
            </Card>
          </> : null}

          {p.fasting || p.prayer ? <>
            <Label>{t.monthFasting}</Label>
            <Card style={{ gap: 8 }}>
              {p.fasting ? <Body>{p.fasting[lang]}</Body> : null}
              {p.prayer ? <Body muted>{p.prayer[lang]}</Body> : null}
            </Card>
          </> : null}

          <Text style={{ fontSize: 12, color: theme.muted, lineHeight: 17 }}>{t.monthSources}</Text>
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {p.sources.map(s => <SmallBtn key={s.url} title={s.name} onPress={() => open(s.url, s.name)} />)}
          </View>
        </>}
      </ScrollView>
    </Screen>
  );
}
