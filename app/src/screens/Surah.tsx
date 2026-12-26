import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text as RNText, View } from 'react-native';
import { useFastScroll } from '../fastScroll';
import { usePinchZoom, useZoom, ZoomCtx } from '../pinchZoom';
import * as Clipboard from 'expo-clipboard';
import { useApp } from '../store';
import { useReadingAwake } from '../readingAwake';
import { Ayah, SURAHS, SurahText, fetchSurah, pickEdition } from '../core/quran';
import { Result } from '../core/engine';
import { transliterate } from '../core/translit';
import { arabicDigits, errorText, textEngine, translateText } from '../translate';
import { ResultView } from '../result';
import { Arabic, Body, Btn, Card, Header, Screen, Segmented, SmallBtn, Text, Toggle, useButtonLook } from '../ui';
import { useRecitation } from '../recitation';
import { RECITERS } from '../core/recite';
import { TAJWEED_COLORS, dropBasmala, parseTajweed } from '../core/tajweed';
import { hasTajweed, tajweedText } from '../library';
import { Word, WbwSurah, loadWbw } from '../wbw';
import { DownloadIcon, TajweedLegend } from '../quranParts';
import { StarNum } from './Quran';
import { Route } from '../nav';
import { useQuran } from '../library';
import { SAJDA_SIGN, isSajda, juzStartingAt, withoutSajdaSign } from '../core/juz';

const BASMALA = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

/** The verse text, in tajwīd colours when that is on and the marked text is in the app. */
function VerseText({ a, surah }: { a: Ayah; surah: number }) {
  const { theme, arabicSize, tajweed } = useApp();
  const fs = Math.round(arabicSize * useZoom());
  const ink = theme.dark ? 0 : 1;
  const marked = tajweed ? tajweedText(surah, a.n) : null;
  const pieces = useMemo(() => {
    if (!marked) return null;
    const p = parseTajweed(marked).map(x => ({ ...x, text: x.text.replace(/\s*۩/g, '') }));
    return a.n === 1 && surah !== 1 && surah !== 9 ? dropBasmala(p) : p;
  }, [marked, a.n, surah]);
  // The sign of prostration ۩ is always drawn by the app, in gold, before the verse number.
  const sajda = isSajda(surah, a.n);
  const end = <Arabic size={Math.round(fs * 0.6)} color={theme.primary}>{`${sajda ? ` ${SAJDA_SIGN}` : ''} ۝${arabicDigits(a.n)}`}</Arabic>;
  if (!pieces) return <Arabic size={fs}>{withoutSajdaSign(a.arabic)}{end}</Arabic>;
  return (
    <Arabic size={fs}>
      {pieces.map((p, i) => <RNText key={i} style={p.rule ? { color: TAJWEED_COLORS[p.rule][ink] } : null}>{p.text}</RNText>)}
      {end}
    </Arabic>
  );
}

/** Word by word: Arabic, transliteration and the English meaning of each word, right to left. */
function Words({ words }: { words: Word[] }) {
  const { theme } = useApp();
  const z = useZoom();
  return (
    <View style={{ flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 6 }}>
      {words.map((w, i) => (
        <View key={i} style={{ alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, backgroundColor: theme.chip, maxWidth: 150 * z }}>
          <RNText style={{ fontFamily: theme.fonts.arabic, fontSize: 22 * z, lineHeight: 40 * z, color: theme.arabicInk }}>{w.ar}</RNText>
          <RNText style={{ fontSize: 11.5 * z, color: theme.accent, textAlign: 'center' }}>{w.tr}</RNText>
          <RNText style={{ fontSize: 11.5 * z, color: theme.ink, textAlign: 'center' }}>{w.en}</RNText>
        </View>
      ))}
    </View>
  );
}

/** A thin gold line with the part (juz) that starts here. */
export function JuzMark({ n, ar }: { n: number; ar: string }) {
  const { t, theme } = useApp();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 12 }}>
      <View style={{ flex: 1, height: 1, backgroundColor: theme.primary, opacity: 0.5 }} />
      <Text style={{ fontSize: 12, fontWeight: '700', letterSpacing: 1, color: theme.primary }}>{`${t.juz.toUpperCase()} ${n}`}</Text>
      <Arabic size={16} selectable={false} color={theme.primary} style={{ lineHeight: 28 }}>{ar}</Arabic>
      <View style={{ flex: 1, height: 1, backgroundColor: theme.primary, opacity: 0.5 }} />
    </View>
  );
}

export function Verse({ a, surah, current, words, onPlay }: { a: Ayah; surah: number; current: boolean; words?: Word[]; onPlay: () => void }) {
  const app = useApp();
  const { t, theme, scheme, mode, showTranslit, showTranslation, bookmarks, setPrefs, hifz } = app;
  const marked = bookmarks.some(b => b.n === surah && b.ayah === a.n);
  const toggleMark = () => setPrefs({ bookmarks: marked ? bookmarks.filter(b => !(b.n === surah && b.ayah === a.n)) : [{ n: surah, ayah: a.n, at: Date.now() }, ...bookmarks].slice(0, 50) });
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<Result | null>(null);
  const [err, setErr] = useState('');
  const translit = transliterate(withoutSajdaSign(a.arabic), { scheme, mode });
  const hidden = hifz && !shown;
  const zoom = useZoom();
  const juz = juzStartingAt(surah, a.n);
  const sajda = isSajda(surah, a.n);

  const explain = async () => {
    if (res) { setRes(null); return; }
    setBusy(true); setErr('');
    try {
      const r = await translateText(a.arabic, app, 'ar2x');
      const withRef: Result = { ...r, arabic: a.arabic, quran: { surah, from: a.n, to: a.n }, verses: [{ n: a.n, arabic: a.arabic, translation: a.translation }] };
      setRes(withRef);
      app.addHistory('quran', withRef);
    } catch (e) { setErr(errorText(e, t)); }
    setBusy(false);
  };

  return (
    <>
    {juz && !(surah === 1 && a.n === 1) ? <JuzMark n={juz.n} ar={juz.ar} /> : null}
    <View style={{ paddingVertical: 14, paddingHorizontal: 8, gap: 8, borderBottomWidth: 1, borderBottomColor: theme.line, backgroundColor: current ? theme.chip : 'transparent', borderRadius: current ? 16 : 0, marginHorizontal: -8 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
        <Pressable accessibilityRole="button" accessibilityLabel={`${t.playFrom} ${a.n}`} onPress={onPlay}><StarNum n={a.n} size={34} /></Pressable>
        <View style={{ flex: 1 }}>
          {hidden ? (
            <Pressable accessibilityRole="button" onPress={() => setShown(true)} style={{ minHeight: 56, borderRadius: 14, borderWidth: 1, borderStyle: 'dashed', borderColor: theme.line, alignItems: 'flex-end', justifyContent: 'center', paddingHorizontal: 12 }}>
              <Arabic size={22} selectable={false}>{`${a.arabic.split(' ')[0]} …`}</Arabic>
              <Text style={{ fontSize: 12, color: theme.muted }}>{t.tapToShow}</Text>
            </Pressable>
          ) : <VerseText a={a} surah={surah} />}
        </View>
      </View>
      {sajda ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-end', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10, borderWidth: 1, borderColor: theme.primary }}>
          <Text style={{ fontSize: 12, fontWeight: '700', color: theme.primary }}>{t.sajdaHere}</Text>
          <Arabic size={18} selectable={false} color={theme.primary} style={{ lineHeight: 28 }}>{SAJDA_SIGN}</Arabic>
        </View>
      ) : null}
      {!hidden && words ? <Words words={words} /> : null}
      {!hidden && showTranslit ? <Text selectable style={{ fontSize: 15.5 * zoom, lineHeight: 23 * zoom, color: theme.accent, fontWeight: '500' }}>{translit}</Text> : null}
      {!hidden && showTranslation && a.translation ? <Body style={{ fontSize: 15 * zoom, lineHeight: 22 * zoom }}>{a.translation}</Body> : null}
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        <SmallBtn title={`▶ ${a.n}`} onPress={onPlay} />
        <SmallBtn title={open ? '–' : '…'} onPress={() => setOpen(o => !o)} />
        <SmallBtn title={marked ? `🔖 ${t.bookmarked}` : t.bookmark} tone={marked ? 'accent' : undefined} onPress={toggleMark} />
        {hifz && shown ? <SmallBtn title={t.hideAgain} onPress={() => setShown(false)} /> : null}
        {open ? <>
          {textEngine(app) === 'claude' ? <SmallBtn title={t.explainVerse} tone="accent" onPress={explain} disabled={busy} /> : null}
          <SmallBtn title={t.copy} onPress={() => Clipboard.setStringAsync(`${a.arabic}\n${translit}\n${a.translation}\n(${SURAHS[surah - 1].name} ${surah}:${a.n})`).catch(() => {})} />
        </> : null}
      </View>
      {busy ? <ActivityIndicator color={theme.primary} /> : null}
      {err ? <Body muted>{err}</Body> : null}
      {res ? <ResultView r={res} /> : null}
    </View>
    </>
  );
}

/** Player at the bottom of a sūra: play/pause, previous/next verse, repeat count (ḥifẓ) and download. */
function Player({ n }: { n: number }) {
  const { t, theme, reciter, hifz, hifzRepeat } = useApp();
  const look = useButtonLook();
  const rec = useRecitation();
  const [msg, setMsg] = useState('');
  const here = rec.now && rec.now.surah === n ? rec.now : null;
  const prog = rec.progress[n];
  const done = rec.downloaded(n);
  const name = RECITERS.find(r => r.id === reciter)?.name ?? reciter;
  const dl = async () => {
    if (prog && !prog.error) { rec.cancel(n); return; }
    setMsg('');
    const r = await rec.download(n);
    setMsg(r === 'wifi' ? t.needWifi : r === 'error' ? t.downloadFail : '');
  };
  return (
    <View style={{ gap: 4 }}>
      {msg ? <Text style={{ fontSize: 12, color: theme.danger, textAlign: 'center' }}>{msg}</Text> : null}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: theme.card, borderWidth: 1, borderColor: theme.line, borderRadius: 22, padding: 8 }}>
        <Pressable accessibilityRole="button" accessibilityLabel={here?.playing ? t.pause : t.play} onPress={() => (here ? rec.toggle() : rec.play(n, 1))}
          style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: look.bg, borderWidth: 1, borderColor: look.border, alignItems: 'center', justifyContent: 'center' }}>
          {here?.loading ? <ActivityIndicator color={look.fg} /> : <Text style={{ color: look.fg, fontSize: 18, fontWeight: '700' }}>{here?.playing ? '❚❚' : '▶'}</Text>}
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text numberOfLines={1} style={{ fontSize: 13.5, fontWeight: '700', color: theme.ink }}>{here ? `${t.verse} ${here.ayah} / ${SURAHS[n - 1].ayahs}${hifz && hifzRepeat > 1 ? ` · ${here.rep}/${hifzRepeat}` : ''}` : t.listenSurah}</Text>
          <Text numberOfLines={1} style={{ fontSize: 11.5, color: theme.muted }}>{`${name} · ${done ? t.onPhone : prog ? `${prog.done}/${prog.total}` : t.streamed}`}</Text>
          {prog ? <View style={{ height: 4, borderRadius: 2, backgroundColor: theme.chip, marginTop: 4 }}><View style={{ width: `${Math.round((prog.done / prog.total) * 100)}%`, height: 4, borderRadius: 2, backgroundColor: theme.primary }} /></View> : null}
        </View>
        {here ? <SmallBtn title="‹" onPress={() => rec.step(-1)} /> : null}
        {here ? <SmallBtn title="›" onPress={() => rec.step(1)} /> : null}
        <Pressable accessibilityRole="button" accessibilityLabel={done ? t.onPhone : t.downloadSurah} disabled={done} onPress={dl}
          style={{ width: 44, height: 44, borderRadius: 14, borderWidth: 1, borderColor: done ? theme.good : theme.primary, alignItems: 'center', justifyContent: 'center' }}>
          <DownloadIcon state={done ? 'done' : prog && !prog.error ? 'busy' : 'idle'} part={prog ? prog.done / prog.total : 0} />
        </Pressable>
      </View>
    </View>
  );
}

export default function Surah({ n, ayah, onBack, go }: { n: number; ayah?: number; onBack: () => void; go: (r: Route) => void }) {
  useReadingAwake();
  const app = useApp();
  const lib = useQuran();
  const { t, theme, lang, editions, scheme, mode, showTranslit, showTranslation, setPrefs, tajweed, wbw, hifz, hifzRepeat, arabicSize } = app;
  const info = SURAHS[n - 1];
  const rec = useRecitation();
  const playing = rec.now && rec.now.surah === n ? rec.now.ayah : 0;
  const [words, setWords] = useState<WbwSurah | null>(null);
  const [wbwErr, setWbwErr] = useState('');
  useEffect(() => {
    if (!wbw || words) return;
    setWbwErr('');
    loadWbw(n, info.ayahs).then(setWords).catch(() => setWbwErr(t.wbwFail));
  }, [wbw, n]); // eslint-disable-line react-hooks/exhaustive-deps
  const edition = pickEdition(lang, editions[lang]);
  const [data, setData] = useState<SurahText | null>(null);
  const [err, setErr] = useState('');
  const [cached, setCached] = useState(false);
  const list = useRef<FlatList<Ayah>>(null);
  const fast = useFastScroll(list, data?.ayahs.length ?? 0, i => `${data?.ayahs[i]?.n ?? i + 1}`);
  const pinch = usePinchZoom();
  // Remembers where you are, for "Continue reading".
  const setPrefsRef = useRef(setPrefs); setPrefsRef.current = setPrefs;
  const onViewable = useRef(({ viewableItems }: { viewableItems: { item: Ayah }[] }) => {
    const first = viewableItems[0]?.item;
    if (first) setPrefsRef.current({ lastRead: { n, ayah: first.n } });
  });

  const local = lib.arabicReady ? lib.surah(n) : null;
  const localFull = !!local && lib.translationReady;

  const load = useCallback(async () => {
    setErr('');
    if (localFull) { setData(local); setCached(true); return; }
    const c = await app.loadSurah(n, edition);
    if (c) { setData(c); setCached(true); }
    if (!c && local) { setData(local); setCached(true); } // Arabic on the phone, translation still coming
    try {
      const fresh = await fetchSurah(n, edition);
      setData(fresh); app.saveSurah(fresh); setCached(true);
    } catch (e) {
      if (!c && !local) setErr(t.loadFail);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, edition, localFull]);
  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (data && ayah && ayah > 1) setTimeout(() => list.current?.scrollToIndex({ index: Math.min(ayah - 1, data.ayahs.length - 1), animated: true }), 300);
  }, [data, ayah]);
  // Follows the recitation: the verse being recited is scrolled into view.
  useEffect(() => {
    if (data && playing) list.current?.scrollToIndex({ index: Math.min(playing - 1, data.ayahs.length - 1), animated: true, viewPosition: 0.2 });
  }, [playing, data]);

  return (
    <Screen>
      <Header title={`${n}. ${info.name}`} sub={data ? `${data.meaning} · ${info.ayahs} ${t.verses}` : `${info.ayahs} ${t.verses}`} onBack={onBack} />
      {!data && !err ? <Card style={{ alignItems: 'center', paddingVertical: 28 }}><ActivityIndicator color={theme.primary} /><Text style={{ color: theme.muted }}>{t.loading}</Text></Card> : null}
      {err ? <Card><Body>{err}</Body><Btn title={t.retry} onPress={load} /></Card> : null}
      {data ? (
        <ZoomCtx.Provider value={pinch.zoom}>
        <View style={{ flex: 1 }} {...pinch.handlers}>
        <FlatList
          ref={list}
          scrollEnabled={!pinch.pinching}
          {...fast.listProps}
          data={data.ayahs}
          keyExtractor={a => String(a.n)}
          showsVerticalScrollIndicator={false}
          onViewableItemsChanged={onViewable.current}
          viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
          onScrollToIndexFailed={i => setTimeout(() => list.current?.scrollToIndex({ index: i.index, animated: true }), 400)}
          ListHeaderComponent={
            <View style={{ gap: 10, paddingBottom: 6 }}>
              <Card style={{ paddingVertical: 10, gap: 0 }}>
                <Toggle title={t.showTranslit} on={showTranslit} onChange={v => setPrefs({ showTranslit: v })} />
                <Toggle title={t.showTranslation} on={showTranslation} onChange={v => setPrefs({ showTranslation: v })} />
                {hasTajweed() ? <Toggle title={t.tajweedColors} on={tajweed} onChange={v => setPrefs({ tajweed: v })} /> : null}
                <Toggle title={t.wordByWord} on={wbw} onChange={v => setPrefs({ wbw: v })} />
                <Toggle title={t.hifzMode} on={hifz} onChange={v => setPrefs({ hifz: v })} />
                {hifz ? <View style={{ gap: 6, paddingVertical: 6 }}>
                  <Text style={{ fontSize: 13, color: theme.muted }}>{t.hifzSub}</Text>
                  <Segmented options={[['1', '1×'], ['3', '3×'], ['5', '5×'], ['10', '10×']]} value={String(hifzRepeat) as '1' | '3' | '5' | '10'} onChange={v => setPrefs({ hifzRepeat: Number(v) })} />
                </View> : null}
                {wbw ? <Text style={{ fontSize: 12, color: wbwErr ? theme.danger : theme.muted }}>{wbwErr || (words ? t.wbwNote : t.loading)}</Text> : null}
                {tajweed && hasTajweed() ? <TajweedLegend /> : null}
              </Card>
              {data.arabicName ? <Arabic size={Math.round(34 * pinch.zoom)} center color={theme.primary}>{data.arabicName}</Arabic> : null}
              {data.bismillah ? (
                <View style={{ alignItems: 'center' }}>
                  <Arabic size={Math.round(arabicSize * pinch.zoom)} center>{BASMALA}</Arabic>
                  {showTranslit ? <Text style={{ color: theme.accent, fontSize: 15 * pinch.zoom }}>{transliterate(BASMALA, { scheme, mode })}</Text> : null}
                </View>
              ) : null}
            </View>
          }
          contentContainerStyle={{ paddingBottom: 12 }}
          extraData={`${playing}:${words ? 1 : 0}:${tajweed}:${hifz}:${pinch.zoom}`}
          renderItem={({ item }) => <Verse a={item} surah={n} current={playing === item.n} words={wbw ? words?.[item.n] : undefined} onPlay={() => rec.play(n, item.n)} />}
        />
        {fast.bar}
        {pinch.badge}
        </View>
        </ZoomCtx.Provider>
      ) : null}
      {data ? <Player n={n} /> : null}
    </Screen>
  );
}
