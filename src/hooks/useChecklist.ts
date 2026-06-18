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
import {
  ChecklistItem,
  CreateChecklistInput,
  ChecklistPhase,
  PHASE_ORDER,
} from '../types/checklist';

export function useChecklist(productionId: string) {
  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!productionId) return;

    const q = query(
      collection(db, PATHS.checklist(productionId)),
      orderBy('sortOrder', 'asc'),
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as ChecklistItem[];
        setItems(data);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [productionId]);

  const createItem = async (input: CreateChecklistInput) => {
    await addDoc(collection(db, PATHS.checklist(productionId)), {
      ...input,
      createdAt: serverTimestamp(),
    });
  };

  const updateItem = async (itemId: string, updates: Partial<ChecklistItem>) => {
    await updateDoc(doc(db, PATHS.checklistItem(productionId, itemId)), updates);
  };

  const toggleItem = async (item: ChecklistItem) => {
    await updateDoc(doc(db, PATHS.checklistItem(productionId, item.id)), {
      completed: !item.completed,
      completedAt: item.completed ? null : serverTimestamp(),
    });
  };

  const deleteItem = async (itemId: string) => {
    await deleteDoc(doc(db, PATHS.checklistItem(productionId, itemId)));
  };

  // Grouped by phase, in canonical phase order.
  const byPhase: Record<ChecklistPhase, ChecklistItem[]> = {
    preProdMeeting: [],
    afterMeeting: [],
    beforeTravel: [],
    onSet: [],
  };
  for (const item of items) {
    byPhase[item.phase].push(item);
  }

  return {
    items,
    loading,
    error,
    createItem,
    updateItem,
    toggleItem,
    deleteItem,
    byPhase,
    phaseOrder: PHASE_ORDER,
    completedCount: items.filter((i) => i.completed).length,
    totalCount: items.length,
  };
}
