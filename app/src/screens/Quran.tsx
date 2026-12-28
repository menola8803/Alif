import React, { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useApp } from '../store';
import { SURAHS } from '../core/quran';
import { arabicDigits } from '../translate';
import { useQuran } from '../library';
import { SurahDownload } from '../quranParts';
import { useRecitation } from '../recitation';
import { Arabic, Card, PageTitle, Segmented, SmallBtn, TAB_SPACE, Text, TextInput } from '../ui';
import { JUZ, SAJDA, juzRange } from '../core/juz';
import { pictureFor } from '../pictures';
import { PictureBand } from '../today';

/** Eight-pointed star with a number in it (verse and sūra numbers). */
export function StarNum({ n, size = 40, hideNumber }: { n: number; size?: number; hideNumber?: boolean }) {
  const { theme } = useApp();
  const r = size / 2 - 1, c = size / 2, s = r / Math.SQRT2;
  const d = `M${c - s} ${c - s}H${c + s}V${c + s}H${c - s}ZM${c} ${c - r}L${c + r} ${c}L${c} ${c + r}L${c - r} ${c}Z`;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute' }}><Path d={d} stroke={theme.primary} strokeOpacity={0.7} strokeWidth={1.2} fill="none" /></Svg>
      {hideNumber ? <View style={{ width: 8, height: 8, backgroundColor: theme.primary, transform: [{ rotate: '45deg' }] }} /> : <Text style={{ fontSize: size > 34 ? 12 : 10, fontWeight: '700', color: theme.ink }}>{n}</Text>}
    </View>
  );
}

export default function Quran({ open, openJuz, onAwrad, onGear, glow }: { open: (n: number, ayah?: number) => void; openJuz: (n: number) => void; onAwrad: () => void; onGear: () => void; glow: boolean }) {
  const { t, theme, lastRead, bookmarks, quranView, setPrefs, quranImg } = useApp();
  const { width } = useWindowDimensions();
  const pic = quranImg === 'none' ? null : pictureFor(quranImg);
  const lib = useQuran();
  const rec = useRecitation();
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const k = q.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[ʿʾ'-]/g, '');
    if (!k) return SURAHS;
    return SURAHS.filter(s => String(s.number) === k || s.name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[ʿʾ'-]/g, '').includes(k));
  }, [q]);

  return (
    <View style={{ flex: 1, gap: 12 }}>
      <PageTitle title={t.quranTitle} sub={t.quranSub} onGear={onGear} glow={glow} />
      {/* Own picture under the title (Settings › Pictures › Qurʾān), edge to edge with the fade above and below */}
      {pic ? <PictureBand src={pic.src} focus={pic.focus} height={Math.min(width * 0.55, 240)} /> : null}
      {lastRead ? (
        <Pressable accessibilityRole="button" onPress={() => open(lastRead.n, lastRead.ayah)}
          style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 20, borderWidth: 1, borderColor: theme.line, backgroundColor: theme.card, opacity: pressed ? 0.85 : 1 })}>
          <StarNum n={lastRead.n} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 15, fontWeight: '700', color: theme.ink }}>{t.continueReading}</Text>
            <Text style={{ fontSize: 13, color: theme.muted }}>{`${SURAHS[lastRead.n - 1].name} · ${t.verse} ${lastRead.ayah}`}</Text>
          </View>
          <Text style={{ color: theme.muted, fontSize: 18 }}>›</Text>
        </Pressable>
      ) : null}
      {bookmarks.length ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, alignItems: 'center', paddingVertical: 2 }} style={{ flexGrow: 0, flexShrink: 0 }}>
          {bookmarks.map(b => (
            <Pressable key={`${b.n}:${b.ayah}`} accessibilityRole="button" onPress={() => open(b.n, b.ayah)}
              style={({ pressed }) => ({ minHeight: 40, paddingHorizontal: 12, borderRadius: 12, borderWidth: 1, borderColor: theme.primary, backgroundColor: theme.chip, flexDirection: 'row', alignItems: 'center', gap: 7, opacity: pressed ? 0.8 : 1 })}>
              {/* gold bookmark */}
              <Svg width={11} height={14} viewBox="0 0 11 14"><Path d="M1 1h9v12l-4.5-3.2L1 13z" fill={theme.primary} /></Svg>
              <Text style={{ color: theme.primary, fontWeight: '600', fontSize: 14 }}>{`${SURAHS[b.n - 1].name} ${b.n}:${b.ayah}`}</Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : null}
      <Pressable accessibilityRole="button" onPress={onAwrad}
        style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, borderRadius: 20, borderWidth: 1, borderColor: theme.primary, backgroundColor: theme.chip, opacity: pressed ? 0.85 : 1 })}>
        <StarNum n={0} hideNumber />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: theme.ink }}>{t.awrad}</Text>
          <Text style={{ fontSize: 13, color: theme.muted }}>{t.awradSub}</Text>
        </View>
        <Text style={{ fontFamily: theme.fonts.arabic, fontSize: 18, lineHeight: 32, color: theme.arabicInk }}>أَوْرَاد</Text>
      </Pressable>
      {/* Only while the Qur'an is being fetched, or if that failed – once it is on the phone, the manual says so */}
      {lib.status !== 'ready' ? <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 }}>
        {lib.status === 'loading' ? <ActivityIndicator color={theme.primary} /> : <View style={{ width: 10, height: 10, backgroundColor: lib.status === 'idle' ? theme.muted : theme.danger, transform: [{ rotate: '45deg' }] }} />}
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 13, color: theme.ink, lineHeight: 18 }}>
            {lib.status === 'loading' || lib.status === 'idle' ? (lib.arabicReady ? t.libArabicOnly : t.libLoading) : t.libError}
          </Text>
          <Text style={{ fontSize: 11, color: theme.muted }}>{lib.edition} · {t.libSource}</Text>
        </View>
        {lib.status === 'error' ? <SmallBtn title={t.libDownload} tone="accent" onPress={lib.ensure} /> : null}
      </Card> : null}
      <Segmented<'surah' | 'juz'> options={[['surah', t.bySurah], ['juz', t.byJuz]]} value={quranView} onChange={v => setPrefs({ quranView: v })} />
      {quranView === 'juz' ? (
        <FlatList
          data={JUZ}
          keyExtractor={z => String(z.n)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: TAB_SPACE }}
          ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: theme.line, marginLeft: 56 }} />}
          renderItem={({ item: z }) => {
            const r = juzRange(z.n), last = r[r.length - 1];
            const sajdas = SAJDA.filter(([s2, a2]) => r.some(([rs, ra, rb]) => rs === s2 && a2 >= ra && a2 <= rb)).length;
            return (
              <Pressable accessibilityRole="button" onPress={() => openJuz(z.n)} style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 10, opacity: pressed ? 0.7 : 1 })}>
                <StarNum n={z.n} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 16, fontWeight: '600', color: theme.ink }}>{`${t.juz} ${z.n}`}</Text>
                  <Text style={{ fontSize: 13, color: theme.muted }}>{`${t.juzFrom.replace('{a}', `${SURAHS[z.surah - 1].name} ${z.ayah}`).replace('{b}', `${SURAHS[last[0] - 1].name} ${last[2]}`)}${sajdas ? ` · ۩ ${t.sajdaCount.replace('{n}', String(sajdas))}` : ''}`}</Text>
                </View>
                <Arabic size={18} selectable={false} style={{ lineHeight: 32 }}>{z.ar}</Arabic>
              </Pressable>
            );
          }}
        />
      ) : <>
      <TextInput value={q} onChangeText={setQ} placeholder={t.searchSurah} placeholderTextColor={theme.muted}
        style={{ minHeight: 46, borderRadius: 14, borderWidth: 1, borderColor: theme.line, backgroundColor: theme.card, paddingHorizontal: 14, color: theme.ink, fontSize: 15 }} />
      <FlatList
        data={list}
        keyExtractor={s => String(s.number)}
        extraData={`${rec.version}:${JSON.stringify(rec.progress)}`}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: TAB_SPACE }}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: theme.line, marginLeft: 56 }} />}
        renderItem={({ item: s }) => (
          <Pressable accessibilityRole="button" onPress={() => open(s.number)} style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 10, opacity: pressed ? 0.7 : 1 })}>
            <StarNum n={s.number} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: theme.ink }}>{s.name}</Text>
              <Text style={{ fontSize: 13, color: theme.muted }}>{s.ayahs} {t.verses}{rec.progress[s.number] ? ` · ${rec.progress[s.number].done}/${rec.progress[s.number].total}` : ''}</Text>
            </View>
            <Text style={{ fontFamily: theme.fonts.arabic, fontSize: 19, lineHeight: 34, color: theme.arabicInk }}>{lib.surahName(s.number) ?? arabicDigits(s.number)}</Text>
            <SurahDownload n={s.number} />
          </Pressable>
        )}
      />
      </>}
    </View>
  );
}
