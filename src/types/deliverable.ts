import { Timestamp } from 'firebase/firestore';

export type DeliverableType = 'video' | 'elearning' | 'onepoint' | 'other';
export type DeliverableLanguage = 'english' | 'spanish' | 'bilingual';
export type TranslationType = 'dubbing' | 'subtitles';
export type LmsFormat = 'scorm12' | 'scorm2004' | 'xapi';

export type DeliverableStage =
  | 'logging'
  | 'roughCut'
  | 'clientReview'
  | 'revisions'
  | 'colorAudio'
  | 'motionGraphics'
  | 'translation'
  | 'finalQC'
  | 'delivered';

export interface StageHistoryEntry {
  stage: DeliverableStage;
  timestamp: Timestamp;
  note?: string;
}

export interface FeedbackItem {
  text: string;
  addressed: boolean;
}

export interface FeedbackRound {
  round: number;
  receivedAt: Timestamp;
  items: FeedbackItem[];
}

export interface Deliverable {
  id: string;
  title: string;
  type: DeliverableType;
  stage: DeliverableStage;
  language: DeliverableLanguage;
  translationType?: TranslationType;
  lmsFormat?: LmsFormat;
  dueDate?: Timestamp;
  deliveredAt?: Timestamp;
  stageHistory: StageHistoryEntry[];
  feedbackLog: FeedbackRound[];
  notes?: string;
  createdAt: Timestamp;
}

export type CreateDeliverableInput = Omit<Deliverable, 'id' | 'createdAt'>;

// Pipeline stage order — used for Kanban column sort
export const STAGE_ORDER: DeliverableStage[] = [
  'logging',
  'roughCut',
  'clientReview',
  'revisions',
  'colorAudio',
  'motionGraphics',
  'translation',
  'finalQC',
  'delivered',
];

export const STAGE_LABELS: Record<DeliverableStage, string> = {
  logging: 'Logging',
  roughCut: 'Rough Cut',
  clientReview: 'Client Review',
  revisions: 'Revisions',
  colorAudio: 'Color & Audio',
  motionGraphics: 'Motion Graphics',
  translation: 'Translation',
  finalQC: 'Final QC',
  delivered: 'Delivered',
};

export const DELIVERABLE_TYPE_LABELS: Record<DeliverableType, string> = {
  video: 'Video',
  elearning: 'eLearning',
  onepoint: 'One-Point',
  other: 'Other',
};
