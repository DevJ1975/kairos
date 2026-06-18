import { Timestamp } from 'firebase/firestore';

export type ChecklistPhase = 'preProdMeeting' | 'afterMeeting' | 'beforeTravel' | 'onSet';
export type ChecklistPriority = 'high' | 'medium' | 'low';

export interface ChecklistItem {
  id: string;
  phase: ChecklistPhase;
  item: string;
  priority: ChecklistPriority;
  completed: boolean;
  completedAt?: Timestamp;
  sortOrder: number;
  notes?: string;
  createdAt: Timestamp;
}

export type CreateChecklistInput = Omit<ChecklistItem, 'id' | 'createdAt'>;

export const PHASE_LABELS: Record<ChecklistPhase, string> = {
  preProdMeeting: 'Before Pre-Production Meeting',
  afterMeeting: 'During or After Meeting',
  beforeTravel: 'Before Travel',
  onSet: 'On-Set Day Of',
};

export const PHASE_ORDER: ChecklistPhase[] = [
  'preProdMeeting',
  'afterMeeting',
  'beforeTravel',
  'onSet',
];
