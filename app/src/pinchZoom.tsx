import React, { createContext, useContext, useRef, useState } from 'react';
import { GestureResponderEvent, Text, View } from 'react-native';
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
 * Pinch with two fingers to make the Qur'an text bigger or smaller (70–250 %) – a way to see better. The zoom stays,
 * in every sūra and juzʾ and after a restart, until the person pinches back to the original size (close to 100 % it
 * snaps there). Nothing else resets it: the percentage only shows while pinching.
 * Built on the responder system (no extra native library): the list stops scrolling while two fingers are down.
 */
export function usePinchZoom() {
  const { theme, quranZoom, quranPinch, setPrefs } = useApp();
  const [zoom, setZoom] = useState(quranPinch ? quranZoom || 1 : 1);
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
  const badge = pinching ? (
    <View pointerEvents="none" style={{ position: 'absolute', top: 8, left: 0, right: 0, alignItems: 'center' }}>
      <View style={{ paddingHorizontal: 14, height: 30, borderRadius: 15, justifyContent: 'center', backgroundColor: theme.card, borderWidth: 1, borderColor: theme.primary }}>
        <Text style={{ fontSize: 13, fontWeight: '700', color: theme.primary }}>{zoom === 1 ? `${pct} ✓` : pct}</Text>
      </View>
    </View>
  ) : null;

  // Turned off under Settings: no pinching, and the text keeps its normal size.
  if (!quranPinch) return { zoom: 1, pinching: false, handlers: {}, badge: null };
  return { zoom, pinching, handlers, badge };
}
