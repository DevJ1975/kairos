import { useState, useEffect } from 'react';
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../services/firebase/config';
import { PATHS } from '../services/firebase/paths';
import {
  Production,
  CreateProductionInput,
  ACTIVE_PRODUCTION_STATUSES,
} from '../types/production';
import { useAuth } from './useAuth';

export function useProductions() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [productions, setProductions] = useState<Production[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!uid) {
      setProductions([]);
      setLoading(false);
      return;
    }

    const q = query(collection(db, PATHS.productions()), where('ownerId', '==', uid));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as Production[];
        // Sort newest-updated first, client-side (avoids a composite index).
        data.sort((a, b) => (b.updatedAt?.toMillis() ?? 0) - (a.updatedAt?.toMillis() ?? 0));
        setProductions(data);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [uid]);

  const createProduction = async (input: CreateProductionInput): Promise<string> => {
    if (!uid) throw new Error('Not authenticated');
    const ref = await addDoc(collection(db, PATHS.productions()), {
      ...input,
      ownerId: uid,
      collaborators: input.collaborators ?? [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  };

  const updateProduction = async (id: string, updates: Partial<Production>) => {
    await updateDoc(doc(db, PATHS.production(id)), {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  };

  const deleteProduction = async (id: string) => {
    await deleteDoc(doc(db, PATHS.production(id)));
  };

  const archiveProduction = async (id: string) => {
    await updateProduction(id, { status: 'archived' });
  };

  return {
    productions,
    loading,
    error,
    createProduction,
    updateProduction,
    deleteProduction,
    archiveProduction,
    // Derived state
    activeCount: productions.filter((p) => ACTIVE_PRODUCTION_STATUSES.includes(p.status))
      .length,
    archivedCount: productions.filter((p) => p.status === 'archived').length,
  };
}
