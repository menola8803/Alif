import React from 'react';
import { Pressable, Vibration, View } from 'react-native';
import { useApp } from './store';
import { Arabic, Text } from './ui';

/** A card that counts: tap the card to count, hold the counter to reset it (as in Daily Awrad). */
export function CountCard({ title, ar, tr, note, n, goal, onCount, onReset, onGoal, children }: {
  title: string; ar?: string; tr?: string; note?: string; n: number; goal: number;
  onCount: () => void; onReset: () => void; onGoal?: () => void; children?: React.ReactNode;
}) {
  const { t, theme, showTranslation } = useApp();
  const done = n >= goal;
  const counts = goal > 1;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${title} ${n}/${goal}`} onPress={onCount}
      style={({ pressed }) => ({ backgroundColor: theme.card, borderRadius: 22, borderWidth: 1, borderColor: done ? theme.good : theme.line, padding: 16, gap: 8, opacity: pressed ? 0.85 : 1 })}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Text style={{ flex: 1, fontSize: 16, fontWeight: '700', color: theme.ink }}>{title}</Text>
        {onGoal ? (
          <Pressable accessibilityRole="button" accessibilityLabel={`${t.durudGoal} ${goal}`} onPress={onGoal} hitSlop={6}
            style={{ paddingHorizontal: 8, height: 28, borderRadius: 10, borderWidth: 1, borderColor: theme.primary + '77', alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 11.5, fontWeight: '700', color: theme.primary }}>{`${t.durudGoal} ${goal}`}</Text>
          </Pressable>
        ) : null}
        <Pressable accessibilityRole="button" accessibilityLabel={`${n} / ${goal} · ${t.holdToReset}`} onPress={onCount}
          onLongPress={() => { if (n > 0) { Vibration.vibrate(40); onReset(); } }} delayLongPress={600} hitSlop={6}
          style={{ minWidth: 74, paddingHorizontal: 10, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? theme.good : theme.chip }}>
          <Text style={{ fontSize: 14, fontWeight: '700', color: done ? theme.onPrimary : theme.ink }}>{done ? `✓ ${counts ? goal : ''}`.trim() : `${n} / ${goal}`}</Text>
        </Pressable>
      </View>
      {ar ? <Arabic size={24}>{ar}</Arabic> : null}
      {tr ? <Text selectable style={{ fontSize: 15, lineHeight: 22, color: theme.accent, fontWeight: '500' }}>{tr}</Text> : null}
      {note && showTranslation ? <Text style={{ fontSize: 13, lineHeight: 19, color: theme.muted }}>{note}</Text> : null}
      {children}
    </Pressable>
  );
}
