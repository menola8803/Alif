import React, { useEffect, useMemo, useRef } from 'react';
import { FlatList, Linking, Pressable, ScrollView, View } from 'react-native';
import { useApp } from '../store';
import { Route } from '../nav';
import { AFTER, BEFORE, DAYS, DalailItem, EIGHTH, MW, dalailPart, nextPart, pieces, todayPart } from '../core/dalail';
import { muhammadanWay } from '../core/readings';
import { transliterate } from '../core/translit';
import { usePinchZoom, ZoomCtx } from '../pinchZoom';
import { RolePicture } from '../today';
import { StarNum } from './Quran';
import { Arabic, Body, Btn, Card, Header, Label, Screen, SmallBtn, Text, Toggle } from '../ui';

/** Dalāʾil al-Khayrāt: before reading, the seven parts of the week (today's in gold), after reading. */
export default function DalailScreen({ onBack, go }: { onBack: () => void; go: (r: Route) => void }) {
  const { t, theme, lang, dalailImg, dalailPos } = useApp();
  const today = todayPart(new Date());
  const row = (id: string, n?: number) => {
    const p = dalailPart(id);
    if (!p) return null;
    const on = id === today;
    const pos = dalailPos?.[id];
    return (
      <Pressable key={id} accessibilityRole="button" accessibilityLabel={lang === 'sv' ? p.sv : p.en} onPress={() => go({ name: 'dalailPart', id })}
        style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 58, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14, borderWidth: 1, borderColor: on ? theme.primary : theme.line, backgroundColor: theme.card, opacity: pressed ? 0.8 : 1 })}>
        <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: theme.chip, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 12, fontWeight: '700', color: theme.primary }}>{n ?? '·'}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 14.5, fontWeight: '700', color: theme.ink }}>{(lang === 'sv' ? p.sv : p.en) + (on ? ` · ${t.dalailToday}` : '')}</Text>
          <Text style={{ fontSize: 12, color: theme.muted }}>{t.dalailPieces.replace('{n}', String(pieces(p)))}{pos ? ` · ${t.dalailGoOn}` : ''}</Text>
        </View>
        <Arabic size={16} selectable={false} color={theme.primary}>{p.ar}</Arabic>
      </Pressable>
    );
  };
  return (
    <Screen>
      <Header title="Dalāʾil al-Khayrāt" sub={t.dalailSub} onBack={onBack} />
      <ScrollView style={{ marginHorizontal: -16 }} contentContainerStyle={{ gap: 8, paddingBottom: 16, paddingHorizontal: 16 }} showsVerticalScrollIndicator={false}>
        <RolePicture id={dalailImg} />
        <Arabic size={30} center color={theme.primary} selectable={false}>دَلَائِلُ الخَيْرَات</Arabic>
        <Body>{t.dalailIntro}</Body>
        <Label>{t.dalailBefore}</Label>
        {BEFORE.map(id => row(id))}
        <Label>{t.dalailWeek}</Label>
        {DAYS.map((id, i) => row(id, i + 1))}
        {row(EIGHTH, 8)}
        <Label>{t.dalailAfter}</Label>
        {AFTER.map(id => row(id))}
        <Text style={{ fontSize: 12, color: theme.muted, marginTop: 6 }}>{t.dalailSource}</Text>
      </ScrollView>
    </Screen>
  );
}

type Row = { key: string; n?: number; item: DalailItem };

/** One part, laid out like a sūra: numbered pieces, transliteration and (when there is one) translation under each. */
export function DalailPartScreen({ id, onBack, go }: { id: string; onBack: () => void; go: (r: Route) => void }) {
  const { t, theme, lang, scheme, mode, showTranslit, showTranslation, arabicSize, dalailPos, setPrefs } = useApp();
  const p = dalailPart(id)!;
  const pinch = usePinchZoom();
  const z = pinch.zoom;
  const list = useRef<FlatList<Row>>(null);
  const rows = useMemo(() => {
    let n = 0;
    return p.items.map((item, i) => ({ key: String(i), n: 'a' in item ? ++n : undefined, item }));
  }, [p]);
  const rowsLen = useRef(rows.length);
  const hasEn = p.items.some(x => 'a' in x && x.en);
  const mw = MW[id];
  const next = nextPart(id);
  const nextP = next ? dalailPart(next) : null;

  // Open where the reading stopped last time; remember the first piece on the screen.
  const pos = useRef(dalailPos?.[id] ?? 0);
  useEffect(() => {
    const start = dalailPos?.[id] ?? 0;
    if (start > 0) setTimeout(() => list.current?.scrollToIndex({ index: Math.min(start, rows.length - 1), animated: false }), 250);
    return () => { setPrefs({ dalailPos: { ...(dalailPos ?? {}), [id]: pos.current } }); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const onViewable = useRef(({ viewableItems }: { viewableItems: { item: Row }[] }) => {
    const idx = viewableItems.map(v => Number(v.item.key));
    // Read to the end: next time the part opens from the start.
    if (idx.includes(rowsLen.current - 1)) pos.current = 0;
    else if (idx.length) pos.current = idx[0];
  });

  const render = ({ item: r }: { item: Row }) => {
    if ('h' in r.item) return (
      <View style={{ alignItems: 'center', paddingVertical: 12 }}>
        <View style={{ paddingHorizontal: 14, paddingVertical: 4, borderRadius: 12, borderWidth: 1, borderColor: theme.primary }}>
          <Arabic size={Math.round(18 * z)} center color={theme.primary}>{r.item.h}</Arabic>
        </View>
      </View>
    );
    const a = r.item.a;
    return (
      <View style={{ paddingVertical: 14, gap: 8, borderBottomWidth: 1, borderBottomColor: theme.line }}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
          <StarNum n={r.n ?? 0} size={34} />
          <View style={{ flex: 1 }}><Arabic size={Math.round(arabicSize * z)}>{a}</Arabic></View>
        </View>
        {showTranslit && !p.plain ? <Text selectable style={{ fontSize: 15.5 * z, lineHeight: 23 * z, color: theme.accent, fontWeight: '500' }}>{transliterate(a, { scheme, mode })}</Text> : null}
        {showTranslation && r.item.en ? <Body style={{ fontSize: 15 * z, lineHeight: 22 * z }}>{lang === 'sv' ? r.item.sv ?? r.item.en : r.item.en}</Body> : null}
      </View>
    );
  };

  return (
    <Screen>
      <Header title={lang === 'sv' ? p.sv : p.en} sub={`Dalāʾil al-Khayrāt · ${t.dalailPieces.replace('{n}', String(pieces(p)))}`} onBack={onBack} />
      <ZoomCtx.Provider value={z}>
        <View style={{ flex: 1 }} {...pinch.handlers}>
          <FlatList
            ref={list}
            scrollEnabled={!pinch.pinching}
            data={rows}
            keyExtractor={r => r.key}
            renderItem={render}
            extraData={`${z}:${showTranslit}:${showTranslation}`}
            showsVerticalScrollIndicator={false}
            onViewableItemsChanged={onViewable.current}
            viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
            onScrollToIndexFailed={i => setTimeout(() => list.current?.scrollToIndex({ index: i.index, animated: false }), 400)}
            ListHeaderComponent={
              <View style={{ gap: 10, paddingBottom: 6 }}>
                <Card style={{ paddingVertical: 10, gap: 0 }}>
                  {!p.plain ? <Toggle title={t.showTranslit} on={showTranslit} onChange={v => setPrefs({ showTranslit: v })} /> : null}
                  {hasEn ? <Toggle title={t.dalailMeaning} on={showTranslation} onChange={v => setPrefs({ showTranslation: v })} /> : null}
                  {p.plain ? <Text style={{ fontSize: 12.5, color: theme.muted, paddingVertical: 6 }}>{t.dalailPlain}</Text> : null}
                  {mw ? <View style={{ flexDirection: 'row', paddingTop: 8 }}><SmallBtn title={t.dalailMW} onPress={() => Linking.openURL(muhammadanWay(mw)).catch(() => {})} /></View> : null}
                </Card>
                <Arabic size={Math.round(30 * z)} center color={theme.primary}>{p.ar}</Arabic>
              </View>
            }
            ListFooterComponent={
              <View style={{ paddingVertical: 16, gap: 8 }}>
                {nextP ? <Btn title={`${t.dalailNext}: ${lang === 'sv' ? nextP.sv : nextP.en} ›`} onPress={() => { pos.current = 0; go({ name: 'dalailPart', id: next! }); }} /> : null}
              </View>
            }
          />
          {pinch.badge}
        </View>
      </ZoomCtx.Provider>
    </Screen>
  );
}
