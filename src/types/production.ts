import { Timestamp } from 'firebase/firestore';

export type ProductionType = 'documentary' | 'corporate' | 'narrative' | 'event';
export type ProductionStatus =
  | 'pre-production'
  | 'active'
  | 'post-production'
  | 'completed'
  | 'archived';

export interface Production {
  id: string;
  ownerId: string;
  collaborators?: string[];
  title: string;
  client: string;
  type: ProductionType;
  status: ProductionStatus;
  shootDates: {
    start: Timestamp;
    end: Timestamp;
  };
  location?: string;
  description?: string;
  shootDays: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export type CreateProductionInput = Omit<Production, 'id' | 'createdAt' | 'updatedAt'>;

// Productions counted against the free-plan active limit.
export const ACTIVE_PRODUCTION_STATUSES: ProductionStatus[] = [
  'pre-production',
  'active',
  'post-production',
];
