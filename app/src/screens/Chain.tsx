import React from 'react';
import { Image, Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RolePicture } from '../today';
import { useApp } from '../store';
import { usePrayer } from '../prayer';
import { Route } from '../nav';
import { CHAIN, CHAIN_SOURCES } from '../core/chain';
import { MONTHS, toHijri } from '../core/hijri';
import { pictureFor } from '../pictures';
import { shortDate } from '../dates';
import { Arabic, Body, Card, Header, Label, Screen, SmallBtn, Text } from '../ui';

/** The one to three pictures at the top, side by side, with the same fade above and below as on Today. */
function ChainPictures({ height, children }: { height: number; children?: React.ReactNode }) {
  const app = useApp();
  const { theme } = app;
  const { width } = useWindowDimensions();
  const pics = [app.chainImg1, app.chainImg2, app.chainImg3].map(id => (id && id !== 'none' ? pictureFor(id) : null)).filter(Boolean) as NonNullable<ReturnType<typeof pictureFor>>[];
  const bg = theme.bg;
  return (
    <View style={{ height, width, marginHorizontal: -16, overflow: 'hidden', flexDirection: 'row', backgroundColor: theme.card }}>
      {pics.map((p, i) => (
        <Image key={p.id + i} source={p.src} resizeMode="cover" accessibilityIgnoresInvertColors
          style={{ flex: 1, height, borderLeftWidth: i ? 1 : 0, borderColor: bg }} />
      ))}
      <Svg width="100%" height="100%" style={{ position: 'absolute' }} preserveAspectRatio="none" viewBox="0 0 100 100">
        <Defs>
          <LinearGradient id="cf" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={bg} stopOpacity={1} />
            <Stop offset="0.22" stopColor={bg} stopOpacity={0.45} />
            <Stop offset="0.42" stopColor={bg} stopOpacity={0} />
            <Stop offset="0.58" stopColor={bg} stopOpacity={0} />
            <Stop offset="0.8" stopColor={bg} stopOpacity={0.65} />
            <Stop offset="1" stopColor={bg} stopOpacity={1} />
          </LinearGradient>
        </Defs>
        <Rect x={0} y={0} width={100} height={100} fill="url(#cf)" />
      </Svg>
      {children}
    </View>
  );
}

/** The Golden Chain: the pictures, a short explanation, and all 41 masters; tap one for a simple biography. */
export default function ChainScreen({ onBack, go }: { onBack: () => void; go: (r: Route) => void }) {
  const app = useApp();
  const { t, theme, lang } = app;
  const ins = useSafeAreaInsets();
  const hasPics = [app.chainImg1, app.chainImg2, app.chainImg3].some(id => id && id !== 'none' && pictureFor(id));
  const band = 260;
  const back = (
    <Pressable accessibilityRole="button" accessibilityLabel={t.back} onPress={onBack} hitSlop={8}
      style={{ position: 'absolute', top: ins.top + 6, left: 16, width: 44, height: 44, borderRadius: 14, borderWidth: 1, borderColor: theme.primary + '99', backgroundColor: theme.bg + 'B3', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 22, color: theme.primary, fontWeight: '700' }}>‹</Text>
    </Pressable>
  );
  const title = (
    <View style={{ position: 'absolute', left: 16, right: 16, bottom: 10 }}>
      <Text style={{ fontSize: 26, fontWeight: '800', color: theme.ink }}>{t.chainTitle}</Text>
      <Text style={{ fontSize: 13, color: theme.primary }}>{t.chainSub}</Text>
    </View>
  );
  return (
    <Screen>
      <ScrollView style={{ marginTop: -(ins.top + 12) }} contentContainerStyle={{ gap: 8, paddingBottom: 16 }} showsVerticalScrollIndicator={false}>
        {hasPics
          ? <ChainPictures height={band + ins.top}>{back}{title}</ChainPictures>
          : <View style={{ paddingTop: ins.top + 12 }}><Header title={t.chainTitle} sub={t.chainSub} onBack={onBack} /></View>}
        <Card style={{ gap: 6 }}>
          <Body muted>{t.chainIntro}</Body>
          {!hasPics ? <Text style={{ fontSize: 12, color: theme.muted, lineHeight: 17 }}>{t.chainPicHint}</Text> : null}
        </Card>
        {CHAIN.map(s => {
          const recent = s.n >= 39;
          return (
            <Pressable key={s.n} accessibilityRole="button" accessibilityLabel={`${s.n}. ${s.name}`} onPress={() => go({ name: 'shaykh', n: s.n })}
              style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: theme.card, borderRadius: 16, borderWidth: recent ? 1.5 : 1, borderColor: recent ? theme.primary : theme.line, paddingVertical: 10, paddingHorizontal: 12, opacity: pressed ? 0.8 : 1 })}>
              <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: theme.primary + '26', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: theme.primary }}>{s.n === 1 ? 'ﷺ' : s.n}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 15, fontWeight: '700', color: theme.ink }}>{s.name}</Text>
                <Text style={{ fontSize: 12, color: theme.muted }}>{s.life[lang]}</Text>
              </View>
              <Text style={{ fontSize: 18, color: theme.primary }}>›</Text>
            </Pressable>
          );
        })}
        <Text style={{ fontSize: 12, color: theme.muted, marginTop: 6 }}>{t.chainSources}</Text>
        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
          {CHAIN_SOURCES.map(x => <SmallBtn key={x.url} title={x.name} onPress={() => go({ name: 'article', url: x.url, title: x.name })} />)}
        </View>
      </ScrollView>
    </Screen>
  );
}

/** One master: Arabic name, number, life, ʿurs (with the next date), a simple biography, ‹ › to the neighbours. */
export function ShaykhScreen({ n: first, onBack, go }: { n: number; onBack: () => void; go: (r: Route) => void }) {
  const { t, theme, lang, shaykhImg } = useApp();
  const [n, setN] = React.useState(first); // ‹ › move within the page, so Back goes straight back to the chain
  const { now, hijriOffset } = usePrayer();
  const s = CHAIN.find(x => x.n === n) ?? CHAIN[0];
  const prev = CHAIN.find(x => x.n === s.n - 1), next = CHAIN.find(x => x.n === s.n + 1);
  // The next time the ʿurs day comes, by the app's Hijri calendar
  let ursNext: Date | null = null;
  if (s.urs) {
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    for (let i = 0; i < 400 && !ursNext; i++) {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const h = toHijri(d, hijriOffset);
      if (h.m === s.urs.m && h.d === s.urs.d) ursNext = d;
    }
  }
  const ursDay = s.urs ? `${s.urs.d} ${MONTHS[s.urs.m - 1].tr}` : '';
  const row = (k: string, v: string) => (
    <View style={{ flexDirection: 'row', gap: 10, paddingVertical: 2 }}>
      <Text style={{ width: 70, fontSize: 13, color: theme.muted }}>{k}</Text>
      <Text style={{ flex: 1, fontSize: 13.5, fontWeight: '600', color: theme.ink }}>{v}</Text>
    </View>
  );
  return (
    <Screen>
      <Header title={s.name} sub={t.chainNo.replace('{n}', String(s.n))} onBack={onBack} />
      <ScrollView style={{ marginHorizontal: -16 }} contentContainerStyle={{ gap: 12, paddingBottom: 16, paddingHorizontal: 16 }} showsVerticalScrollIndicator={false}>
        <RolePicture id={shaykhImg} />
        <Card style={{ gap: 6 }}>
          <Arabic size={26} center color={theme.primary}>{s.ar}</Arabic>
          {row(t.chainLife, s.life[lang])}
          {s.urs ? row(t.chainUrs, `${s.urs.night ? t.chainUrsNight.replace('{d}', ursDay) : ursDay}${ursNext ? ` · ${t.chainUrsNext.replace('{date}', shortDate(ursNext, lang))}` : ''}`) : null}
          {prev ? row('←', `${prev.n}. ${prev.name}`) : null}
          {next ? row('→', `${next.n}. ${next.name}`) : null}
        </Card>
        <Label>{t.chainBio}</Label>
        <Card style={{ gap: 10 }}>
          <Body>{s.bio[lang]}</Body>
          {s.url ? <View style={{ flexDirection: 'row' }}><SmallBtn title={t.chainRead} onPress={() => go({ name: 'article', url: s.url!, title: s.name })} /></View> : null}
        </Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
          {prev ? <SmallBtn title={`‹ ${prev.n}`} onPress={() => setN(prev.n)} /> : <View />}
          {next ? <SmallBtn title={`${next.n} ›`} onPress={() => setN(next.n)} /> : <View />}
        </View>
      </ScrollView>
    </Screen>
  );
}
