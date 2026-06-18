import { Timestamp } from 'firebase/firestore';

export type UserPlan = 'free' | 'pro' | 'studio';

export interface KairosUser {
  uid: string;
  email: string;
  displayName: string;
  plan: UserPlan;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export const PLAN_LIMITS: Record<UserPlan, { maxActiveProductions: number }> = {
  free: { maxActiveProductions: 2 },
  pro: { maxActiveProductions: Infinity },
  studio: { maxActiveProductions: Infinity },
};

export const PLAN_LABELS: Record<UserPlan, string> = {
  free: 'Free',
  pro: 'Pro',
  studio: 'Studio',
};
