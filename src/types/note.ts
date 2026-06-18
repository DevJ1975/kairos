import { Timestamp } from 'firebase/firestore';

export type NoteCategory = 'general' | 'continuity' | 'technical' | 'followUp';

export interface Note {
  id: string;
  text: string;
  category: NoteCategory;
  day?: 1 | 2;
  pinned: boolean;
  createdAt: Timestamp;
}

export type CreateNoteInput = Omit<Note, 'id' | 'createdAt'>;

export const NOTE_CATEGORY_LABELS: Record<NoteCategory, string> = {
  general: 'General',
  continuity: 'Continuity',
  technical: 'Technical',
  followUp: 'Follow-Up',
};
