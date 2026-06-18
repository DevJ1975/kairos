import { useState, useEffect } from 'react';
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../services/firebase/config';
import { PATHS } from '../services/firebase/paths';
import { ShotListItem, CreateShotInput, ShotStatus } from '../types/shotlist';

export function useShotList(productionId: string) {
  const [shots, setShots] = useState<ShotListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!productionId) return;

    const q = query(
      collection(db, PATHS.shotlist(productionId)),
      orderBy('sortOrder', 'asc'),
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as ShotListItem[];
        setShots(data);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [productionId]);

  const createShot = async (input: CreateShotInput) => {
    await addDoc(collection(db, PATHS.shotlist(productionId)), {
      ...input,
      createdAt: serverTimestamp(),
    });
  };

  const updateShot = async (shotId: string, updates: Partial<ShotListItem>) => {
    await updateDoc(doc(db, PATHS.shot(productionId, shotId)), updates);
  };

  const setStatus = async (shotId: string, status: ShotStatus) => {
    await updateShot(shotId, { status });
  };

  const deleteShot = async (shotId: string) => {
    await deleteDoc(doc(db, PATHS.shot(productionId, shotId)));
  };

  return {
    shots,
    loading,
    error,
    createShot,
    updateShot,
    setStatus,
    deleteShot,
    // Derived
    onsiteShots: shots.filter((s) => s.category === 'onsite'),
    stockShots: shots.filter((s) => s.category === 'stock'),
    capturedCount: shots.filter((s) => s.status === 'captured').length,
    pendingCount: shots.filter((s) => s.status === 'pending').length,
    flaggedCount: shots.filter((s) => s.status === 'flagged').length,
  };
}
