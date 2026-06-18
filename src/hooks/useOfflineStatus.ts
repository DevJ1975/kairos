import { useState, useEffect } from 'react';

/**
 * Best-effort connectivity indicator. Firestore's offline persistence means the
 * app keeps working without a connection; this hook only drives a small "offline"
 * banner. It listens to the global online/offline events where available
 * (web / some RN runtimes). For robust native detection, swap in
 * `@react-native-community/netinfo`.
 */
export function useOfflineStatus(): { isOffline: boolean } {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const target: EventTarget | undefined =
      typeof globalThis !== 'undefined' && 'addEventListener' in globalThis
        ? (globalThis as unknown as EventTarget)
        : undefined;
    if (!target) return;

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    target.addEventListener('online', handleOnline);
    target.addEventListener('offline', handleOffline);

    return () => {
      target.removeEventListener('online', handleOnline);
      target.removeEventListener('offline', handleOffline);
    };
  }, []);

  return { isOffline };
}
