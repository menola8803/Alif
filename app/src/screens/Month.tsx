import React from 'react';
import { Pressable, ScrollView, Vibration, View } from 'react-native';
import { useApp } from '../store';
import { useReadingAwake } from '../readingAwake';
import { usePrayer } from '../prayer';
import { Route } from '../nav';
import { MONTHS, toHijri } from '../core/hijri';
import { MONTH_PRACTICES, Practice, practiceMonth, specialDates, wordsFor } from '../core/months';
import { dayKey } from '../core/awrad';
import { shortDate } from '../dates';
import { Arabic, Body, Card, Header, Label, Screen, SmallBtn, Text } from '../ui';

const WEEKDAY: Record<'sv' | 'en', string[]> = {
  sv: ['sön', 'mån', 'tis', 'ons', 'tors', 'fre', 'lör'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
};

function Counter({ p, day, n, onTap, onReset, onOpen }: { p: Practice; day: number; n: number; onTap: () => void; onReset: () => void; onOpen?: () => void }) {
  const { t, theme, lang, showTranslation } = useApp();
  const w = wordsFor(p, day);
  const done = n >= p.count;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${p.title[lang]} ${n}/${p.count}`} onPress={onTap}
      style={({ pressed }) => ({ backgroundColor: theme.card, borderRadius: 22, borderWidth: 1, borderColor: done ? theme.good : theme.line, padding: 16, gap: 8, opacity: pressed ? 0.85 : 1 })}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Text style={{ flex: 1, fontSize: 16, fontWeight: '700', color: theme.ink }}>{p.title[lang]}</Text>
        {/* Hold the counter itself to reset it, as in Daily Awrad */}
        <Pressable accessibilityRole="button" accessibilityLabel={`${n} / ${p.count} · ${t.holdToReset}`} onPress={onTap} onLongPress={onReset} delayLongPress={600} hitSlop={6}
          style={{ minWidth: 74, paddingHorizontal: 10, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? theme.good : theme.chip }}>
          <Text style={{ fontSize: 14, fontWeight: '700', color: done ? theme.onPrimary : theme.ink }}>{done ? `✓ ${p.count}` : `${n} / ${p.count}`}</Text>
        </Pressable>
      </View>
      {w.ar ? <Arabic size={26}>{w.ar}</Arabic> : null}
      {w.tr && w.ar ? <Text selectable style={{ fontSize: 15, lineHeight: 22, color: theme.accent, fontWeight: '500' }}>{w.tr}</Text> : null}
      {p.note && showTranslation ? <Text style={{ fontSize: 13, lineHeight: 19, color: theme.muted }}>{p.note[lang]}</Text> : null}
      {onOpen ? <View style={{ flexDirection: 'row' }}><SmallBtn title={t.monthOpenDua} onPress={onOpen} /></View> : null}
    </Pressable>
  );
}

/** The month's practices (Naqshbandi): its duʿā, daily dhikr with counters, the special days with dates, fasting. */
export default function MonthScreen({ onBack, go }: { onBack: () => void; go: (r: Route) => void }) {
  useReadingAwake();
  const { t, theme, lang, monthDay, monthCounts, setPrefs } = useApp();
  const { now, hijriOffset } = usePrayer();
  const h = toHijri(now, hijriOffset);
  const cur = practiceMonth(now, hijriOffset);
  const p = cur?.p ?? MONTH_PRACTICES[7];
  const y = cur?.y ?? (h.m > p.m ? h.y + 1 : h.y);
  const inMonth = h.m === p.m;
  const day = inMonth ? h.d : 1;
  const month = MONTHS[p.m - 1];
  const today = dayKey(now);
  const counts = monthDay === today ? monthCounts : {};
  const set = (id: string, v: number) => setPrefs({ monthDay: today, monthCounts: { ...counts, [id]: Math.max(0, v) } });
  const dates = specialDates(p.m, y, hijriOffset);
  const d = (x: Date) => `${WEEKDAY[lang][x.getDay()]} ${shortDate(x, lang)}`;
  const dateText = (k: keyof typeof dates) => {
    const v = dates[k];
    if (v.to) return `${d(v.from)} – ${d(v.to)}`;
    if (v.night && k !== 'start') {
      const next = new Date(v.night.getFullYear(), v.night.getMonth(), v.night.getDate() + 1);
      return t.monthNightTo.replace('{a}', d(v.night)).replace('{b}', d(next));
    }
    return d(v.from);
  };
  const open = (url: string, title: string) => go({ name: 'article', url, title });

  return (
    <Screen>
      <Header title={month.tr} sub={`${t.monthSub} · ${y} AH`} onBack={onBack} />
      <ScrollView contentContainerStyle={{ gap: 12, paddingBottom: 12 }} showsVerticalScrollIndicator={false}>
        <Card style={{ gap: 8 }}>
          <Text style={{ fontSize: 13, color: theme.muted }}>
            {inMonth ? t.monthDayOf.replace('{d}', String(h.d)).replace('{m}', month.tr) : cur && cur.days > 0 ? t.monthBeginsIn.replace('{n}', String(cur.days)) : cur ? t.monthBeginsToday : ''}
          </Text>
          <Arabic size={26} color={theme.primary}>{p.dua.ar}</Arabic>
          <Text selectable style={{ fontSize: 15, lineHeight: 22, color: theme.accent, fontWeight: '500' }}>{p.dua.tr}</Text>
          <Body muted>{p.dua.meaning[lang]}</Body>
          <Text style={{ fontSize: 12, lineHeight: 17, color: theme.muted, fontStyle: 'italic' }}>{p.dua.note[lang]}</Text>
        </Card>

        <Label>{t.monthDaily.replace('{m}', month.tr)}</Label>
        <Text style={{ fontSize: 12.5, color: theme.muted, lineHeight: 18 }}>{t.monthDailyHelp}</Text>
        {p.daily.map(x => {
          const n = counts[x.id] ?? 0;
          return (
            <Counter key={x.id} p={x} day={day} n={n}
              onTap={() => set(x.id, n >= x.count ? n : n + 1)}
              onReset={() => { if (n > 0) { Vibration.vibrate(40); set(x.id, 0); } }}
              onOpen={x.url ? () => open(x.url!, x.title[lang]) : undefined} />
          );
        })}

        <Label>{t.monthSpecial}</Label>
        <Card style={{ gap: 12 }}>
          {p.days.map(s => (
            <View key={s.kind} style={{ gap: 2 }}>
              <View style={{ flexDirection: 'row', gap: 8, alignItems: 'baseline', flexWrap: 'wrap' }}>
                <Text style={{ fontSize: 15, fontWeight: '700', color: theme.ink }}>{s.title[lang]}</Text>
                <Text style={{ fontSize: 13, fontWeight: '700', color: theme.primary }}>{dateText(s.kind)}</Text>
              </View>
              <Text style={{ fontSize: 13, lineHeight: 19, color: theme.muted }}>{s.note[lang]}</Text>
            </View>
          ))}
        </Card>

        <Label>{t.monthFasting}</Label>
        <Card style={{ gap: 8 }}>
          <Body>{p.fasting[lang]}</Body>
          <Body muted>{p.prayer[lang]}</Body>
        </Card>

        <Text style={{ fontSize: 12, color: theme.muted, lineHeight: 17 }}>{t.monthSources}</Text>
        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
          {p.sources.map(s => <SmallBtn key={s.url} title={s.name} onPress={() => open(s.url, s.name)} />)}
        </View>
      </ScrollView>
    </Screen>
  );
}
