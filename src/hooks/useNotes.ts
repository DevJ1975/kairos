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
import { Note, CreateNoteInput } from '../types/note';

export function useNotes(productionId: string) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!productionId) return;

    const q = query(
      collection(db, PATHS.notes(productionId)),
      orderBy('createdAt', 'desc'),
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as Note[];
        setNotes(data);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [productionId]);

  const createNote = async (input: CreateNoteInput) => {
    await addDoc(collection(db, PATHS.notes(productionId)), {
      ...input,
      createdAt: serverTimestamp(),
    });
  };

  const updateNote = async (noteId: string, updates: Partial<Note>) => {
    await updateDoc(doc(db, PATHS.note(productionId, noteId)), updates);
  };

  const togglePin = async (note: Note) => {
    await updateNote(note.id, { pinned: !note.pinned });
  };

  const deleteNote = async (noteId: string) => {
    await deleteDoc(doc(db, PATHS.note(productionId, noteId)));
  };

  // Pinned notes float to the top, otherwise newest-first (query order).
  const sorted = [...notes].sort((a, b) => Number(b.pinned) - Number(a.pinned));

  return {
    notes: sorted,
    loading,
    error,
    createNote,
    updateNote,
    togglePin,
    deleteNote,
    pinnedCount: notes.filter((n) => n.pinned).length,
  };
}
