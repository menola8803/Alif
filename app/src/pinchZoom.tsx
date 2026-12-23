import React, { createContext, useContext, useRef, useState } from 'react';
import { GestureResponderEvent, Pressable, Text, View } from 'react-native';
import { useApp } from './store';

/** The Qur'an text's zoom (1 = the size set under Settings). Verses read it from here. */
export const ZoomCtx = createContext(1);
export const useZoom = () => useContext(ZoomCtx);

const MIN = 0.7, MAX = 2.5, STEP = 0.05, SNAP = 0.08;
const clamp = (z: number) => Math.min(MAX, Math.max(MIN, Math.round(z / STEP) * STEP));

function spread(e: GestureResponderEvent) {
  const t = e.nativeEvent.touches;
  return t.length < 2 ? 0 : Math.hypot(t[0].pageX - t[1].pageX, t[0].pageY - t[1].pageY);
}

/**
 * Pinch with two fingers to make the Qur'an text bigger or smaller (70–250 %). Close to 100 % it snaps back to the
 * right size; the badge (shown while zoomed) takes it back to 100 % with one tap. The zoom is kept for next time.
 * Built on the responder system (no extra native library): the list stops scrolling while two fingers are down.
 */
export function usePinchZoom() {
  const { t, theme, quranZoom, setPrefs } = useApp();
  const [zoom, setZoom] = useState(quranZoom || 1);
  const [pinching, setPinching] = useState(false);
  const z = useRef(zoom);
  const start = useRef({ d: 0, z: 1 });
  const two = (e: GestureResponderEvent) => e.nativeEvent.touches.length >= 2;
  const set = (v: number) => { if (v !== z.current) { z.current = v; setZoom(v); } };
  const end = () => {
    const v = Math.abs(z.current - 1) < SNAP ? 1 : z.current;
    set(v);
    setPinching(false);
    setPrefs({ quranZoom: v });
  };
  const reset = () => { set(1); setPrefs({ quranZoom: 1 }); };

  const handlers = {
    onStartShouldSetResponderCapture: two,
    onMoveShouldSetResponderCapture: two,
    onResponderGrant: (e: GestureResponderEvent) => { start.current = { d: spread(e), z: z.current }; setPinching(true); },
    onResponderMove: (e: GestureResponderEvent) => {
      const d = spread(e);
      if (!d) return;
      if (!start.current.d) { start.current = { d, z: z.current }; return; }
      set(clamp(start.current.z * (d / start.current.d)));
    },
    onResponderRelease: end,
    onResponderTerminate: end,
    onResponderTerminationRequest: () => false,
  };

  const pct = `${Math.round(zoom * 100)} %`;
  const badge = pinching || zoom !== 1 ? (
    <View pointerEvents="box-none" style={{ position: 'absolute', top: 8, left: 0, right: 0, alignItems: 'center' }}>
      <Pressable accessibilityRole="button" accessibilityLabel={`${pct} · ${t.zoomReset}`} onPress={reset} disabled={pinching} hitSlop={8}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, height: 30, borderRadius: 15, backgroundColor: theme.card, borderWidth: 1, borderColor: theme.primary }}>
        <Text style={{ fontSize: 13, fontWeight: '700', color: theme.primary }}>{pct}</Text>
        {!pinching ? <Text style={{ fontSize: 12, color: theme.muted }}>{`↺ ${t.zoomReset}`}</Text> : null}
      </Pressable>
    </View>
  ) : null;

  return { zoom, pinching, handlers, badge };
}
