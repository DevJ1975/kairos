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
import { Subject, CreateSubjectInput } from '../types/subject';

export function useSubjects(productionId: string) {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!productionId) return;

    const q = query(
      collection(db, PATHS.subjects(productionId)),
      orderBy('day', 'asc'),
      orderBy('createdAt', 'asc'),
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as Subject[];
        setSubjects(data);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [productionId]);

  const createSubject = async (input: CreateSubjectInput) => {
    await addDoc(collection(db, PATHS.subjects(productionId)), {
      ...input,
      createdAt: serverTimestamp(),
    });
  };

  const updateSubject = async (subjectId: string, updates: Partial<Subject>) => {
    await updateDoc(doc(db, PATHS.subject(productionId, subjectId)), updates);
  };

  const confirmSubject = async (subjectId: string) => {
    await updateSubject(subjectId, { status: 'confirmed' });
  };

  const signReleaseForm = async (subjectId: string) => {
    await updateDoc(doc(db, PATHS.subject(productionId, subjectId)), {
      releaseFormSigned: true,
      releaseFormAt: serverTimestamp(),
    });
  };

  const deleteSubject = async (subjectId: string) => {
    await deleteDoc(doc(db, PATHS.subject(productionId, subjectId)));
  };

  return {
    subjects,
    loading,
    error,
    createSubject,
    updateSubject,
    confirmSubject,
    signReleaseForm,
    deleteSubject,
    // Derived state — compute here, not in components
    confirmedCount: subjects.filter((s) => s.status === 'confirmed').length,
    pendingCount: subjects.filter((s) => s.status === 'pending').length,
    releasedCount: subjects.filter((s) => s.releaseFormSigned).length,
    day1Subjects: subjects.filter((s) => s.day === 1),
    day2Subjects: subjects.filter((s) => s.day === 2),
    flexSubjects: subjects.filter((s) => s.day === 0),
  };
}
