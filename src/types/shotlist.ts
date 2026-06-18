import { Timestamp } from 'firebase/firestore';

export type ShotCategory = 'onsite' | 'stock';
export type ShotPriority = 'high' | 'medium' | 'low';
export type ShotStatus = 'pending' | 'captured' | 'skipped' | 'flagged';

export interface ShotListItem {
  id: string;
  category: ShotCategory;
  description: string;
  location?: string;
  day?: 1 | 2;
  priority: ShotPriority;
  status: ShotStatus;
  notes?: string;
  sortOrder: number;
  createdAt: Timestamp;
}

export type CreateShotInput = Omit<ShotListItem, 'id' | 'createdAt'>;
