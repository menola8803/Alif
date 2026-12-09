import React, { useEffect, useRef, useState } from 'react';
import Constants from 'expo-constants';
import { isNewer } from '../update';
import { Image, Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Rect, Stop } from 'react-native-svg';
import { pictureFor } from '../pictures';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../store';
import { usePrayer } from '../prayer';
import { Route } from '../nav';
import { PRAYER_AR, PRAYER_TR, PrayerName } from '../core/prayer';
import { MONTHS, nextSacredMonth, nextSpecial, toHijri } from '../core/hijri';
import { currentOrNext, daysUntil, ramadans } from '../core/ramadan';
import { qibla, compassPoint } from '../core/qibla';
import { AWRAD, countFor, dayKey } from '../core/awrad';
import { practiceMonth } from '../core/months';
import { hijriText, longDate, shortDate } from '../dates';
import { askPermission } from '../reminder';
import { HomeArt, PrayerClock, TimesRow, untilText } from '../today';
import { Arabic, Card, PageTitle, StickyTitle, TAB_SPACE, Text, useStickyTitle } from '../ui';

const SHADOW = { textShadowColor: 'rgba(0,0,0,0.7)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 8 };

function Tile({ title, sub, right, onPress, gold, half }: { title: string; sub: string; right?: React.ReactNode; onPress: () => void; gold?: boolean; half?: boolean }) {
  const { theme } = useApp();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => ({ flex: half ? 1 : undefined, opacity: pressed ? 0.85 : 1 })}>
      <Card style={{ padding: 14, gap: 4, borderColor: gold ? theme.primary : theme.line, flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontSize: 15, fontWeight: '700', color: theme.ink }}>{title}</Text>
          <Text style={{ fontSize: 12.5, color: theme.muted, lineHeight: 17 }}>{sub}</Text>
        </View>
        {right}
        <Text style={{ color: theme.muted, fontSize: 18 }}>›</Text>
      </Card>
    </Pressable>
  );
}

export default function Today({ go, onGear, glow, image }: { go: (r: Route) => void; onGear: () => void; glow: boolean; image: number }) {
  const app = useApp();
  const { t, theme, lang, place, school, prayerNotify, setPrefs, awradDay, awradCounts, awradLevel, todayImg, monthDay, monthCounts } = app;
  const top = todayImg === 'none' ? null : pictureFor(todayImg);
  const ins = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const lift = ins.top + 12; // the Screen's top padding: the picture reaches up behind the status bar
  const headH = Math.min(width * 1.15, 470) + lift;
  // Behind the clock and battery: the page colour; the picture begins just under them and its first ~36 points fade in
  // (on a picture with a little room above a head, that is the upper half of that room). In picture units (0–100).
  // The shade stays full a little past the picture's edge (so the edge itself never shows) and then eases out.
  const shadeTo = Math.min(40, ((ins.top + 42) / headH) * 100);
  const shadeMid = ((ins.top + 3) / headH) * 100;
  // The picture's own size (bundled or read in), to crop it around its focus instead of the middle
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  useEffect(() => {
    setSize(null);
    if (!top) return;
    if (typeof top.src === 'number') { const d = Image.resolveAssetSource(top.src); if (d?.width && d.height) setSize({ w: d.width, h: d.height }); return; }
    const uri = (top.src as { uri?: string }).uri;
    if (uri) Image.getSize(uri, (w, h) => setSize({ w, h }), () => {});
  }, [top?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const crop = (() => {
    const area = headH - ins.top; // the picture's room, from just under the status bar
    const ratio = size && size.w > 0 ? size.h / size.w : area / width;
    let w = width, h = width * ratio;
    if (h < area) { h = area; w = area / ratio; }
    return { w, h, left: -(w - width) / 2, top: ins.top - (h - area) * (top?.focus ?? 0.5) };
  })();
  const { today, next, now, source, hijriOffset } = usePrayer();
  const h = toHijri(now, hijriOffset);
  const month = MONTHS[h.m - 1];
  const sacred = nextSacredMonth(now, hijriOffset);
  const special = nextSpecial(now, hijriOffset);
  // A new version found (App looks at most once a day) → a card; after an update → a card saying so, once.
  const cur = Constants.expoConfig?.version ?? '0.0.0';
  const { ready, updateTag, lastRunVersion } = app;
  useEffect(() => { if (ready && !lastRunVersion) setPrefs({ lastRunVersion: cur }); }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps
  const showUpdated = !!lastRunVersion && lastRunVersion !== cur;
  const ram = currentOrNext(ramadans(now.getFullYear(), now.getFullYear() + 1, hijriOffset), now);
  const q = qibla(place.lat, place.lng);
  // The month's practices (Rajab …): a card while the month goes on, and from two days before it begins.
  const pm = practiceMonth(now, hijriOffset);
  const pmName = pm ? MONTHS[pm.p.m - 1].tr : '';
  const pmDone = pm && monthDay === dayKey(now) ? pm.p.daily.filter(x => (monthCounts[x.id] ?? 0) >= x.count).length : 0;

  const steps = AWRAD.filter(s => !s.optional);
  const doneSteps = awradDay === dayKey(now) ? steps.filter(s => (awradCounts[s.id] ?? 0) >= countFor(s, awradLevel, now)).length : 0;

  const toggle = async (k: PrayerName) => {
    const on = !prayerNotify[k];
    if (on && !(await askPermission())) return;
    setPrefs({ prayerNotify: { ...prayerNotify, [k]: on } });
  };
  const clock = Math.min(width - 32, 360);
  const sticky = useStickyTitle();
  const sref = useRef<React.ComponentRef<typeof ScrollView>>(null);

  return (
    // With a picture the page reaches the screen's edges, so the picture can go from edge to edge and up to the top.
    <View style={{ flex: 1 }}>
    <ScrollView ref={sref} onScroll={sticky.onScroll} scrollEventThrottle={sticky.scrollEventThrottle} style={{ marginHorizontal: -16, marginTop: top ? -lift : 0 }}
      contentContainerStyle={{ gap: 12, paddingBottom: TAB_SPACE, paddingHorizontal: 16 }} showsVerticalScrollIndicator={false}>
      {top ? (
        // The chosen picture behind the title and the next prayer, fading into the page colour.
        <View style={{ marginHorizontal: -16, height: headH, marginBottom: -8 }}>
          {/* The picture fills the width from just under the clock and battery, cropped around its focus (read-in pictures:
              from their top, so the room above a head is kept). */}
          <View style={{ position: 'absolute', left: 0, right: 0, top: ins.top, bottom: 0, overflow: 'hidden' }}>
            <Image source={top.src} resizeMode="cover" style={{ position: 'absolute', left: crop.left, top: crop.top - ins.top, width: crop.w, height: crop.h }} />
          </View>
          <Svg width="100%" height="100%" style={{ position: 'absolute' }} preserveAspectRatio="none" viewBox="0 0 100 100">
            <Defs>
              <LinearGradient id="tt" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={theme.bg} stopOpacity={0.75} />
                <Stop offset="0.2" stopColor={theme.bg} stopOpacity={0.15} />
                <Stop offset="0.4" stopColor={theme.bg} stopOpacity={0} />
                <Stop offset="0.62" stopColor={theme.bg} stopOpacity={0.35} />
                <Stop offset="0.85" stopColor={theme.bg} stopOpacity={0.85} />
                <Stop offset="1" stopColor={theme.bg} stopOpacity={1} />
              </LinearGradient>
              <LinearGradient id="ts" x1="0" y1="0" x2="0" y2={shadeTo} gradientUnits="userSpaceOnUse">
                {(() => {
                  // ease out (no visible line where the fade begins): full until just past the edge, then softer and softer
                  const m = Math.min(0.9, shadeMid / shadeTo), at = (f: number) => m + (1 - m) * f;
                  return [[0, 1], [m, 1], [at(0.2), 0.86], [at(0.4), 0.62], [at(0.6), 0.36], [at(0.8), 0.14], [1, 0]].map(([o, a]) => (
                    <Stop key={o} offset={o} stopColor={theme.bg} stopOpacity={a} />
                  ));
                })()}
              </LinearGradient>
              {/* a soft shade behind the next prayer, so the time reads well on any picture */}
              <RadialGradient id="tc" cx="50" cy="78" rx="42" ry="20" gradientUnits="userSpaceOnUse">
                <Stop offset="0" stopColor={theme.bg} stopOpacity={0.6} />
                <Stop offset="0.6" stopColor={theme.bg} stopOpacity={0.3} />
                <Stop offset="1" stopColor={theme.bg} stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Rect x={0} y={0} width={100} height={100} fill="url(#tt)" />
            <Rect x={0} y={0} width={100} height={100} fill="url(#tc)" />
            {/* behind the clock and battery: the page colour, fading softly into the picture */}
            <Rect x={0} y={0} width={100} height={shadeTo} fill="url(#ts)" />
          </Svg>
          <View style={{ paddingHorizontal: 16, paddingTop: lift }}>
            <PageTitle title={t.tabToday} sub={`${longDate(now, lang)} · ${hijriText(h)}`} onGear={onGear} glow={glow} />
          </View>
          {next ? (
            <Pressable accessibilityRole="button" accessibilityLabel={t.prayerTimes} onPress={() => go({ name: 'prayer' })} style={{ position: 'absolute', left: 0, right: 0, bottom: 36, alignItems: 'center' }}>
              <Text style={{ fontSize: 11.5, fontWeight: '700', letterSpacing: 1.3, color: '#F3D9A0', ...SHADOW }}>{t.nextPrayer.toUpperCase()}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={{ fontSize: 28, fontWeight: '700', color: '#FFFFFF', ...SHADOW }}>{PRAYER_TR[next.name]}</Text>
                <Arabic size={22} selectable={false} color="#F3D9A0" style={{ lineHeight: 40, ...SHADOW }}>{PRAYER_AR[next.name]}</Arabic>
              </View>
              <Text style={{ fontSize: 44, fontWeight: '800', color: '#E8B04A', lineHeight: 50, ...SHADOW }}>{`${String(next.at.getHours()).padStart(2, '0')}:${String(next.at.getMinutes()).padStart(2, '0')}`}</Text>
              <Text style={{ fontSize: 13, color: '#F3D9A0', ...SHADOW }}>{untilText(next.minutes, lang)}</Text>
            </Pressable>
          ) : null}
        </View>
      ) : <>
      <PageTitle title={t.tabToday} sub={`${longDate(now, lang)} · ${hijriText(h)}`} onGear={onGear} glow={glow} />

      {today ? (
        <Pressable accessibilityRole="button" accessibilityLabel={t.prayerTimes} onPress={() => go({ name: 'prayer' })} style={{ alignItems: 'center' }}>
          <View style={{ width: clock, height: clock }}>
            <PrayerClock day={today} now={now} next={next?.name} size={clock} />
            <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
              {next ? <>
                <Text style={{ fontSize: 11, fontWeight: '700', letterSpacing: 1.2, color: theme.accent }}>{t.nextPrayer.toUpperCase()}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={{ fontSize: 24, fontWeight: '700', color: theme.ink }}>{PRAYER_TR[next.name]}</Text>
                  <Arabic size={20} selectable={false} style={{ lineHeight: 36 }}>{PRAYER_AR[next.name]}</Arabic>
                </View>
                <Text style={{ fontSize: 32, fontWeight: '700', color: theme.primary, lineHeight: 38 }}>{`${String(next.at.getHours()).padStart(2, '0')}:${String(next.at.getMinutes()).padStart(2, '0')}`}</Text>
                <Text style={{ fontSize: 12.5, color: theme.muted }}>{untilText(next.minutes, lang)}</Text>
              </> : null}
            </View>
          </View>
        </Pressable>
      ) : null}
      </>}
      {today ? <TimesRow day={today} next={next?.name} notify={prayerNotify} onToggle={toggle} /> : null}
      <Text style={{ fontSize: 11.5, color: theme.muted, textAlign: 'center' }} onPress={() => go({ name: 'prayer' })}>
        {`${place.name} · MWL · ʿaṣr ${school === 'hanafi' ? 'Ḥanafī' : t.asrStandard} · ${source === 'aladhan' ? 'Aladhan' : t.calcOnPhone} ›`}
      </Text>

      <Tile title={t.awrad} sub={`${doneSteps} / ${steps.length} ${t.awradStepsDone}`} onPress={() => go({ name: 'awrad' })}
        right={<Arabic size={18} selectable={false} style={{ lineHeight: 32 }}>أَوْرَاد</Arabic>} />
      {pm ? (
        <Tile gold={pm.days > 0} title={pm.days === 0 ? `${pmName} ${pm.y}` : pm.days === 1 ? t.monthCardStarts.replace('{m}', pmName) : t.monthCardIn.replace('{m}', pmName).replace('{n}', String(pm.days))}
          sub={pm.days === 0 ? t.monthCardDay.replace('{d}', String(h.d)).replace('{m}', pmName).replace('{done}', String(pmDone)).replace('{n}', String(pm.p.daily.length)) : t.monthCardSub}
          onPress={() => go({ name: 'month' })} right={<Arabic size={18} selectable={false} style={{ lineHeight: 32 }}>{MONTHS[pm.p.m - 1].ar}</Arabic>} />
      ) : null}
      {updateTag && isNewer(updateTag, cur) ? (
        <Tile gold title={t.updateCard.replace('{v}', updateTag.replace(/^v/, ''))} sub={t.updateCardSub}
          onPress={() => go({ name: 'update', auto: true })} right={<Text style={{ fontSize: 22, color: theme.primary }}>↓</Text>} />
      ) : null}
      {showUpdated ? (
        <Tile title={t.updatedCard.replace('{v}', cur)} sub={t.updatedCardSub}
          onPress={() => setPrefs({ lastRunVersion: cur })} right={<Text style={{ fontSize: 20, color: theme.accent }}>✓</Text>} />
      ) : null}
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Tile half title={t.qibla} sub={`${Math.round(q)}° ${compassPoint(q, lang)}`} onPress={() => go({ name: 'qibla' })} />
        <Tile half title={t.mosques} sub={t.mosquesNear} onPress={() => go({ name: 'mosques' })} />
      </View>
      {/* One card for the Hijri calendar: the month, the next special day and, when it is near, the next sacred month. */}
      <Tile gold title={`${h.d} ${month.tr} ${h.y}`}
        sub={[
          special.days === 0 ? `${t.todayIs} ${special.day.tr}` : `${special.day.tr} · ${shortDate(special.date, lang)} · ${t.inDays.replace('{n}', String(special.days))}`,
          sacred.days <= 45 ? `${t.sacredMonth}: ${sacred.month.tr} · ${t.inDays.replace('{n}', String(sacred.days))}` : '',
        ].filter(Boolean).join('\n')}
        onPress={() => go({ name: 'hijri' })} right={<Arabic size={18} selectable={false} style={{ lineHeight: 32 }}>{month.ar}</Arabic>} />
      {/* The next Ramadan (or the one going on): opens Hijri › Ramadan */}
      {ram ? (
        <Tile title={`Ramadan ${ram.hy} · ${daysUntil(ram, now) === 0 ? t.ramNow : t.ramInDays.replace('{n}', String(daysUntil(ram, now)))}`}
          sub={t.ramTodayCard.replace('{a}', shortDate(ram.start, lang)).replace('{b}', `${shortDate(ram.end, lang)} ${ram.end.getFullYear()}`)}
          onPress={() => go({ name: 'hijri', tab: 'ramadan' })} right={<Arabic size={22} selectable={false} color={theme.primary} style={{ lineHeight: 36 }}>رَمَضَان</Arabic>} />
      ) : null}

      <HomeArt index={image} height={320} />
    </ScrollView>
      <StickyTitle show={sticky.show} title={t.tabToday} onGear={onGear} glow={glow} onTop={() => sref.current?.scrollTo({ y: 0, animated: true })} />
    </View>
  );
}
