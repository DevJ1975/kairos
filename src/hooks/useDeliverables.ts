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
  arrayUnion,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../services/firebase/config';
import { PATHS } from '../services/firebase/paths';
import {
  Deliverable,
  CreateDeliverableInput,
  DeliverableStage,
  StageHistoryEntry,
  FeedbackRound,
  STAGE_ORDER,
} from '../types/deliverable';

export function useDeliverables(productionId: string) {
  const [deliverables, setDeliverables] = useState<Deliverable[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!productionId) return;

    const q = query(
      collection(db, PATHS.deliverables(productionId)),
      orderBy('createdAt', 'asc'),
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as Deliverable[];
        setDeliverables(data);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [productionId]);

  const createDeliverable = async (input: CreateDeliverableInput) => {
    await addDoc(collection(db, PATHS.deliverables(productionId)), {
      ...input,
      createdAt: serverTimestamp(),
    });
  };

  const updateDeliverable = async (id: string, updates: Partial<Deliverable>) => {
    await updateDoc(doc(db, PATHS.deliverable(productionId, id)), updates);
  };

  const advanceStage = async (id: string, stage: DeliverableStage, note?: string) => {
    // serverTimestamp() is not allowed inside array elements; use Timestamp.now().
    const entry: StageHistoryEntry = {
      stage,
      timestamp: Timestamp.now(),
      ...(note ? { note } : {}),
    };
    await updateDoc(doc(db, PATHS.deliverable(productionId, id)), {
      stage,
      stageHistory: arrayUnion(entry),
      ...(stage === 'delivered' ? { deliveredAt: serverTimestamp() } : {}),
    });
  };

  const addFeedbackRound = async (id: string, itemTexts: string[]) => {
    const deliverable = deliverables.find((d) => d.id === id);
    const roundNumber = (deliverable?.feedbackLog?.length ?? 0) + 1;
    const round: FeedbackRound = {
      round: roundNumber,
      receivedAt: Timestamp.now(),
      items: itemTexts.map((text) => ({ text, addressed: false })),
    };
    await updateDoc(doc(db, PATHS.deliverable(productionId, id)), {
      feedbackLog: arrayUnion(round),
    });
  };

  const toggleFeedbackItem = async (
    id: string,
    roundIndex: number,
    itemIndex: number,
  ) => {
    const deliverable = deliverables.find((d) => d.id === id);
    if (!deliverable) return;
    // Deep-clone the feedback log, flip the one item, and write it back whole
    // (Firestore can't patch a nested array element in place).
    const nextLog: FeedbackRound[] = deliverable.feedbackLog.map((round, ri) =>
      ri !== roundIndex
        ? round
        : {
            ...round,
            items: round.items.map((item, ii) =>
              ii !== itemIndex ? item : { ...item, addressed: !item.addressed },
            ),
          },
    );
    await updateDoc(doc(db, PATHS.deliverable(productionId, id)), {
      feedbackLog: nextLog,
    });
  };

  const deleteDeliverable = async (id: string) => {
    await deleteDoc(doc(db, PATHS.deliverable(productionId, id)));
  };

  // Grouped by stage for the Kanban board, in canonical pipeline order.
  const byStage = STAGE_ORDER.map((stage) => ({
    stage,
    items: deliverables.filter((d) => d.stage === stage),
  }));

  return {
    deliverables,
    loading,
    error,
    createDeliverable,
    updateDeliverable,
    advanceStage,
    addFeedbackRound,
    toggleFeedbackItem,
    deleteDeliverable,
    byStage,
    deliveredCount: deliverables.filter((d) => d.stage === 'delivered').length,
    totalCount: deliverables.length,
  };
}
