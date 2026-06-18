import { Timestamp } from 'firebase/firestore';

export type ActivityType =
  | 'setup'
  | 'induction'
  | 'interview'
  | 'broll'
  | 'break'
  | 'lunch'
  | 'wrap'
  | 'other';

export type ActivityStatus = 'pending' | 'inProgress' | 'completed' | 'skipped';

export interface ScheduleActivity {
  id: string;
  day: 1 | 2;
  startTime: string; // HH:MM — 24-hour
  endTime: string;
  activity: string;
  type: ActivityType;
  location?: string;
  subjectId?: string; // References subjects subcollection
  notes?: string;
  status: ActivityStatus;
  completedAt?: Timestamp;
  sortOrder: number;
  createdAt: Timestamp;
}

export type CreateActivityInput = Omit<ScheduleActivity, 'id' | 'createdAt'>;

export const ACTIVITY_TYPE_LABELS: Record<ActivityType, string> = {
  setup: 'Setup',
  induction: 'Induction',
  interview: 'Interview',
  broll: 'B-Roll',
  break: 'Break',
  lunch: 'Lunch',
  wrap: 'Wrap',
  other: 'Other',
};
