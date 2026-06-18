import { Timestamp } from 'firebase/firestore';

export type SubjectStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type SubjectTopic = 'culture' | 'hazard-awareness' | 'peer-feedback' | 'general';

export interface Subject {
  id: string;
  name: string;
  role: string;
  organization?: string;
  phone?: string;
  email?: string;
  day: 1 | 2 | 0; // 0 = flex/TBD
  timeSlot?: string; // HH:MM 24-hour format
  status: SubjectStatus;
  topics: SubjectTopic[];
  releaseFormSigned: boolean;
  releaseFormAt?: Timestamp;
  notes?: string;
  createdAt: Timestamp;
}

export type CreateSubjectInput = Omit<Subject, 'id' | 'createdAt'>;

export const TOPIC_LABELS: Record<SubjectTopic, string> = {
  culture: 'Culture',
  'hazard-awareness': 'Hazard Awareness',
  'peer-feedback': 'Peer Feedback',
  general: 'General',
};
