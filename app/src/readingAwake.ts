import { useEffect } from 'react';
import { AppState } from 'react-native';
import { AlifNativeModule } from '../modules/alif-native';
import { useApp } from './store';

/**
 * While the person reads (a sūra, a juzʾ, Daily Awrad, the month's practices) the screen stays on, so it never times
 * out – and so no screen saver (Alif's or the phone's own) starts in the middle of reading. Turned off under
 * Settings › Widget and screen saver, the screen goes off as usual. Leaving the page gives the phone its timeout back.
 */
export function useReadingAwake() {
  const { readingAwake } = useApp();
  useEffect(() => {
    if (!readingAwake || !AlifNativeModule) return;
    const on = () => { try { AlifNativeModule?.screenAwake(true, -1); } catch {} };
    on();
    const s = AppState.addEventListener('change', st => { if (st === 'active') on(); });
    return () => { s.remove(); try { AlifNativeModule?.screenAwake(false, -1); } catch {} };
  }, [readingAwake]);
}
