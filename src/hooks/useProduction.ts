import { useState, useEffect } from 'react';
import { doc, onSnapshot, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebase/config';
import { PATHS } from '../services/firebase/paths';
import { Production } from '../types/production';

export function useProduction(productionId: string) {
  const [production, setProduction] = useState<Production | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!productionId) return;

    const unsubscribe = onSnapshot(
      doc(db, PATHS.production(productionId)),
      (snapshot) => {
        if (snapshot.exists()) {
          setProduction({ id: snapshot.id, ...snapshot.data() } as Production);
        } else {
          setProduction(null);
        }
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [productionId]);

  const updateProduction = async (updates: Partial<Production>) => {
    await updateDoc(doc(db, PATHS.production(productionId)), {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  };

  return { production, loading, error, updateProduction };
}
