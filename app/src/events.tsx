// Reminders for sunna fasts, blessed nights and ʿurs days (Settings › Reminders). All off by default. The next 60
// days are scheduled as notifications the evening before, at the chosen time; they are rescheduled when the app
// starts or a setting changes, so they follow the Hijri calendar and the person's ±1 day.
import React, { useEffect, useMemo } from 'react';
import { Platform, Pressable, ScrollView, View } from 'react-native';
import * as Notifications from 'expo-notifications';
import { RolePicture } from './today';
import { useApp } from './store';
import { usePrayer } from './prayer';
import { upcomingEvents, reminderEvenings } from './core/events';
import { askPermission, uses12h } from './reminder';
import { formatTime } from './core/awrad';
import { shortDate } from './dates';
import { Card, Header, Label, Screen, Text, Toggle } from './ui';

const CHANNEL = 'events';

async function reschedule(list: { id: string; at: Date; body: string }[], title: string) {
  try {
    const all = await Notifications.getAllScheduledNotificationsAsync();
    for (const n of all) if (n.identifier.startsWith('event-')) await Notifications.cancelScheduledNotificationAsync(n.identifier).catch(() => {});
    if (!list.length) return;
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync(CHANNEL, {
        name: 'Fasta, nätter, ʿurs', importance: Notifications.AndroidImportance.DEFAULT,
        lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC, lightColor: '#E8B04A',
      });
    }
    if (!(await askPermission())) return;
    for (const e of list) {
      await Notifications.scheduleNotificationAsync({
        identifier: e.id,
        content: { title, body: e.body, data: { open: 'month' } },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: e.at, channelId: CHANNEL },
      }).catch(() => {});
    }
  } catch {}
}

/** Keeps the scheduled reminders in step with the settings (mounted once in App). */
export function EventsManager() {
  const { ready, evFast, evNights, evUrs, evHour, evMinute, lang, t } = useApp();
  const { hijriOffset } = usePrayer();
  useEffect(() => {
    if (!ready) return;
    const now = new Date();
    const any = evFast || evNights || evUrs;
    const ev = any ? upcomingEvents(now, hijriOffset, { fast: evFast, nights: evNights, urs: evUrs }, 60) : [];
    const list = reminderEvenings(ev, evHour, evMinute, lang, now, { tonight: t.evNotifTonight, tomorrow: t.evNotifTomorrow });
    reschedule(list, 'Alif');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, evFast, evNights, evUrs, evHour, evMinute, lang, hijriOffset]);
  return null;
}

const WD: Record<'sv' | 'en', string[]> = { sv: ['sön', 'mån', 'tis', 'ons', 'tors', 'fre', 'lör'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] };

/** Settings › Reminders: three switches, the time, and what is coming. */
export function EventsScreen({ onBack }: { onBack: () => void }) {
  const { t, theme, lang, evFast, evNights, evUrs, evHour, evMinute, setPrefs, eventsImg } = useApp();
  const { now, hijriOffset } = usePrayer();
  const coming = useMemo(() => upcomingEvents(now, hijriOffset, { fast: evFast, nights: evNights, urs: evUrs }, 45).slice(0, 14),
    [now.toDateString(), hijriOffset, evFast, evNights, evUrs]); // eslint-disable-line react-hooks/exhaustive-deps
  const turn = (k: 'evFast' | 'evNights' | 'evUrs', v: boolean) => { setPrefs({ [k]: v } as never); if (v) askPermission(); };
  const step = (min: number) => { const m = (evHour * 60 + evMinute + min + 1440) % 1440; setPrefs({ evHour: Math.floor(m / 60), evMinute: m % 60 }); };
  const btn = (label: string, min: number) => (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={() => step(min)} hitSlop={6}
      style={({ pressed }) => ({ width: 44, height: 40, borderRadius: 12, borderWidth: 1, borderColor: theme.primary + '88', backgroundColor: theme.chip, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.7 : 1 })}>
      <Text style={{ fontSize: 16, fontWeight: '700', color: theme.primary }}>{label}</Text>
    </Pressable>
  );
  const sub = (s: string) => <Text style={{ fontSize: 12.5, color: theme.muted, lineHeight: 18, marginTop: -4, marginBottom: 6 }}>{s}</Text>;
  return (
    <Screen>
      <Header title={t.evTitle} sub={t.evSub} onBack={onBack} />
      <ScrollView style={{ marginHorizontal: -16 }} contentContainerStyle={{ gap: 12, paddingBottom: 16, paddingHorizontal: 16 }} showsVerticalScrollIndicator={false}>
        <RolePicture id={eventsImg} />
        <Card style={{ gap: 4 }}>
          <Toggle title={t.evFast} on={evFast} onChange={v => turn('evFast', v)} />{sub(t.evFastSub)}
          <Toggle title={t.evNights} on={evNights} onChange={v => turn('evNights', v)} />{sub(t.evNightsSub)}
          <Toggle title={t.evUrs} on={evUrs} onChange={v => turn('evUrs', v)} />{sub(t.evUrsSub)}
        </Card>
        <Card style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Text style={{ flex: 1, fontSize: 15, fontWeight: '600', color: theme.ink }}>{t.evTime}</Text>
            {btn('−', -15)}
            <Text style={{ minWidth: 64, textAlign: 'center', fontSize: 17, fontWeight: '700', color: theme.ink }}>{formatTime(evHour, evMinute, uses12h())}</Text>
            {btn('+', 15)}
          </View>
          <Text style={{ fontSize: 12.5, color: theme.muted, lineHeight: 18 }}>{t.evHow}</Text>
        </Card>
        <Label>{t.evNext}</Label>
        <Card style={{ gap: 8 }}>
          {coming.length ? coming.map((e, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 10, alignItems: 'baseline' }}>
              <Text style={{ width: 86, fontSize: 13, fontWeight: '700', color: theme.primary }}>{`${WD[lang][e.day.getDay()]} ${shortDate(e.day, lang)}`}</Text>
              <Text style={{ flex: 1, fontSize: 13.5, color: theme.ink }}>{e.kind === 'night' ? `🌙 ${e.title[lang]}` : e.title[lang]}</Text>
            </View>
          )) : <Text style={{ fontSize: 13.5, color: theme.muted }}>{t.evNone}</Text>}
        </Card>
      </ScrollView>
    </Screen>
  );
}
