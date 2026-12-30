import React, { useState } from 'react';
import { Linking, Pressable, ScrollView, View } from 'react-native';
import { RolePicture } from '../today';
import { useApp } from '../store';
import { Route } from '../nav';
import { KHATM, KHATM_SOURCES } from '../core/khatm';
import { DURUD } from '../core/durud';
import { READINGS, isOutside, isPdf } from '../core/readings';
import { dayKey } from '../core/awrad';
import { CountCard } from '../countCard';
import { Arabic, Body, Btn, Card, Header, Label, Screen, SmallBtn, Text } from '../ui';

/** Opens a source: a web page inside Alif, a PDF in the browser (Alif's page view does not show PDFs). */
export function openSource(go: (r: Route) => void, url: string, title: string) {
  // PDFs, and the Muhammadan Way app's links (they open that app when it is on the phone), go outside Alif
  if (isPdf(url) || isOutside(url)) Linking.openURL(url).catch(() => {});
  else go({ name: 'article', url, title });
}

/** Khatm al-Khwājagān step by step: each step counts; the counts stay until "Start over". */
export function KhatmScreen({ onBack, go }: { onBack: () => void; go: (r: Route) => void }) {
  const { t, theme, lang, khatmCounts, setPrefs, khatmImg } = useApp();
  const set = (id: string, v: number) => setPrefs({ khatmCounts: { ...khatmCounts, [id]: Math.max(0, v) } });
  const done = KHATM.every(s => (khatmCounts[s.id] ?? 0) >= s.count);
  return (
    <Screen>
      <Header title={t.khatmTitle} sub={t.khatmSub} onBack={onBack} />
      <ScrollView style={{ marginHorizontal: -16 }} contentContainerStyle={{ gap: 12, paddingBottom: 16, paddingHorizontal: 16 }} showsVerticalScrollIndicator={false}>
        <RolePicture id={khatmImg} />
        <Card><Body muted>{t.khatmIntro}</Body></Card>
        {KHATM.map((s, i) => {
          const n = khatmCounts[s.id] ?? 0;
          return (
            <CountCard key={s.id} title={`${i + 1}. ${s.title[lang]}`} ar={s.ar} tr={s.tr} note={s.note?.[lang]} n={n} goal={s.count}
              onCount={() => set(s.id, Math.min(s.count, n + 1))} onReset={() => set(s.id, 0)}>
              {s.surah ? <View style={{ flexDirection: 'row' }}><SmallBtn title={t.monthOpenSurah} onPress={() => go({ name: 'surah', n: s.surah! })} /></View> : null}
            </CountCard>
          );
        })}
        {done ? <Text style={{ fontSize: 15, fontWeight: '700', color: theme.good, textAlign: 'center' }}>{t.khatmDone}</Text> : null}
        <Btn kind="secondary" title={t.khatmReset} onPress={() => setPrefs({ khatmCounts: {} })} />
        <Text style={{ fontSize: 12, color: theme.muted }}>{t.chainSources}</Text>
        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
          {KHATM_SOURCES.map(x => <SmallBtn key={x.url} title={x.name} onPress={() => openSource(go, x.url, x.name)} />)}
        </View>
      </ScrollView>
    </Screen>
  );
}

const GOALS = [10, 33, 100];

/** Durūd sharīf: six ṣalawāt with counters (start over every day) and a goal to pick. */
export function DurudScreen({ onBack, go }: { onBack: () => void; go: (r: Route) => void }) {
  const { t, theme, lang, durudDay, durudCounts, durudGoal, setPrefs, durudImg } = useApp();
  const today = dayKey(new Date());
  const counts = durudDay === today ? durudCounts : {};
  const set = (id: string, v: number) => setPrefs({ durudDay: today, durudCounts: { ...counts, [id]: Math.max(0, v) } });
  return (
    <Screen>
      <Header title={t.durudTitle} sub={t.durudSub} onBack={onBack} />
      <ScrollView style={{ marginHorizontal: -16 }} contentContainerStyle={{ gap: 12, paddingBottom: 16, paddingHorizontal: 16 }} showsVerticalScrollIndicator={false}>
        <RolePicture id={durudImg} />
        <Text style={{ fontSize: 12.5, color: theme.muted, lineHeight: 18 }}>{t.durudHelp}</Text>
        {DURUD.map(d => {
          const n = counts[d.id] ?? 0;
          const goal = durudGoal[d.id] ?? d.goal;
          const options = [...new Set([d.goal, ...GOALS])].sort((a, b) => a - b);
          const nextGoal = options[(options.indexOf(goal) + 1) % options.length];
          return (
            <CountCard key={d.id} title={d.title} ar={d.ar} tr={d.tr} note={d.meaning[lang]} n={n} goal={goal}
              onCount={() => set(d.id, n + 1)} onReset={() => set(d.id, 0)}
              onGoal={() => setPrefs({ durudGoal: { ...durudGoal, [d.id]: nextGoal } })}>
              <Text style={{ fontSize: 12.5, color: theme.muted, lineHeight: 18 }}>{d.when[lang]}</Text>
              <View style={{ flexDirection: 'row' }}><SmallBtn title={d.src.name} onPress={() => openSource(go, d.src.url, d.title)} /></View>
            </CountCard>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

/** The readings – Daily Dhikr, Dalāʾil al-Khayrāt, Ḥizb al-Aʿẓam, Mawlid, Burda – explained simply, with the texts
 *  opening from the Naqshbandi pages. No counters. */
export function ReadingsScreen({ onBack, go }: { onBack: () => void; go: (r: Route) => void }) {
  const { t, theme, lang, readingsImg } = useApp();
  const [open, setOpen] = useState('');
  return (
    <Screen>
      <Header title={t.readTitle} sub={t.readSub} onBack={onBack} />
      <ScrollView style={{ marginHorizontal: -16 }} contentContainerStyle={{ gap: 12, paddingBottom: 16, paddingHorizontal: 16 }} showsVerticalScrollIndicator={false}>
        <RolePicture id={readingsImg} />
        {READINGS.map(r => (
          <Card key={r.id} style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Text style={{ flex: 1, fontSize: 16, fontWeight: '700', color: theme.ink }}>{r.title}</Text>
              <Arabic size={20} selectable={false} color={theme.primary}>{r.ar}</Arabic>
            </View>
            <Body>{r.what[lang]}</Body>
            <Label>{t.readWhen}</Label>
            <Body muted>{r.when[lang]}</Body>
            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              {r.awrad ? <SmallBtn title={t.readInApp} onPress={() => go({ name: 'awrad' })} /> : null}
              {r.reader === 'dalail' ? <SmallBtn title={t.dalailRead} onPress={() => go({ name: 'dalail' })} /> : null}
              {r.links.map(l => <SmallBtn key={l.url} title={l.name} onPress={() => openSource(go, l.url, r.title)} />)}
            </View>
            {r.songs ? (
              <Pressable accessibilityRole="button" accessibilityState={{ expanded: open === r.id }} onPress={() => setOpen(open === r.id ? '' : r.id)}
                style={{ flexDirection: 'row', alignItems: 'center', minHeight: 40, borderTopWidth: 1, borderTopColor: theme.line, marginTop: 4 }}>
                <Text style={{ flex: 1, fontSize: 14, fontWeight: '700', color: theme.primary }}>{(r.list === 'parts' ? t.readParts : t.readSongs).replace('{n}', String(r.songs.length))}</Text>
                <Text style={{ fontSize: 16, color: theme.primary }}>{open === r.id ? '⌃' : '⌄'}</Text>
              </Pressable>
            ) : null}
            {r.songs && open === r.id ? r.songs.map(x => (
              <Pressable key={x.url} accessibilityRole="button" accessibilityLabel={x.tr} onPress={() => go({ name: 'article', url: x.url, title: x.tr })}
                style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44, paddingHorizontal: 10, borderRadius: 12, backgroundColor: theme.chip, opacity: pressed ? 0.8 : 1 })}>
                <Text style={{ flex: 1, fontSize: 13.5, color: theme.ink }}>{x.tr}</Text>
                <Arabic size={16} selectable={false}>{x.ar}</Arabic>
              </Pressable>
            )) : null}
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}
