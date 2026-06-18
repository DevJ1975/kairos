import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase/config';
import { PATHS } from '../services/firebase/paths';
import { KairosUser, UserPlan } from '../types/user';
import { useAuth } from './useAuth';

export function useUser() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [kairosUser, setKairosUser] = useState<KairosUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) {
      setKairosUser(null);
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(
      doc(db, PATHS.user(uid)),
      (snapshot) => {
        setKairosUser(snapshot.exists() ? (snapshot.data() as KairosUser) : null);
        setLoading(false);
      },
      () => setLoading(false),
    );

    return unsubscribe;
  }, [uid]);

  const plan: UserPlan = kairosUser?.plan ?? 'free';

  return { kairosUser, plan, loading };
}
