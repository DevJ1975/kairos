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
import { ScheduleActivity, CreateActivityInput } from '../types/schedule';

export function useSchedule(productionId: string) {
  const [activities, setActivities] = useState<ScheduleActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!productionId) return;

    const q = query(
      collection(db, PATHS.schedule(productionId)),
      orderBy('day', 'asc'),
      orderBy('sortOrder', 'asc'),
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as ScheduleActivity[];
        setActivities(data);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [productionId]);

  const createActivity = async (input: CreateActivityInput) => {
    await addDoc(collection(db, PATHS.schedule(productionId)), {
      ...input,
      createdAt: serverTimestamp(),
    });
  };

  const updateActivity = async (
    activityId: string,
    updates: Partial<ScheduleActivity>,
  ) => {
    await updateDoc(doc(db, PATHS.activity(productionId, activityId)), updates);
  };

  const markComplete = async (activityId: string) => {
    await updateDoc(doc(db, PATHS.activity(productionId, activityId)), {
      status: 'completed',
      completedAt: serverTimestamp(),
    });
  };

  const markSkipped = async (activityId: string) => {
    await updateActivity(activityId, { status: 'skipped' });
  };

  const resetActivity = async (activityId: string) => {
    await updateActivity(activityId, { status: 'pending' });
  };

  const deleteActivity = async (activityId: string) => {
    await deleteDoc(doc(db, PATHS.activity(productionId, activityId)));
  };

  return {
    activities,
    loading,
    error,
    createActivity,
    updateActivity,
    markComplete,
    markSkipped,
    resetActivity,
    deleteActivity,
    // Derived
    day1Activities: activities.filter((a) => a.day === 1),
    day2Activities: activities.filter((a) => a.day === 2),
    completedCount: activities.filter((a) => a.status === 'completed').length,
  };
}
