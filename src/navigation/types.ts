export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Welcome: undefined;
  SignIn: undefined;
  SignUp: undefined;
  PhoneAuth: undefined;
};

export type MainStackParamList = {
  ProductionsList: undefined;
  ProductionDetail: { productionId: string };
  NewProduction: undefined;
  Settings: undefined;
};

export type ProductionTab = 'PreProduction' | 'OnSet' | 'PostProduction';

export type PreProductionStackParamList = {
  PreProductionHome: { productionId: string };
  SubjectRoster: { productionId: string };
  SubjectDetail: { productionId: string; subjectId: string };
  ScheduleBuilder: { productionId: string };
  ShotList: { productionId: string };
  Checklist: { productionId: string };
  ContactDirectory: { productionId: string };
};

export type OnSetStackParamList = {
  OnSetHome: { productionId: string };
  RunSheet: { productionId: string; day?: 1 | 2 };
  ActivityDetail: { productionId: string; activityId: string };
  SubjectCards: { productionId: string };
  ShotListCheckOff: { productionId: string };
  QuickNotes: { productionId: string };
  CrewInduction: { productionId: string };
};

export type PostProductionStackParamList = {
  PostProductionHome: { productionId: string };
  DeliverablesBoard: { productionId: string };
  DeliverableDetail: { productionId: string; deliverableId: string };
  FeedbackLog: { productionId: string; deliverableId: string };
  TranslationTracker: { productionId: string; deliverableId: string };
  DeliverySummary: { productionId: string };
};
