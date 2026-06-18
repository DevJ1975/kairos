// Firestore collection/document path constants.
// Use these everywhere — never hardcode collection strings.
export const PATHS = {
  users: () => 'users',
  user: (uid: string) => `users/${uid}`,
  productions: () => 'productions',
  production: (id: string) => `productions/${id}`,
  subjects: (productionId: string) => `productions/${productionId}/subjects`,
  subject: (productionId: string, subjectId: string) =>
    `productions/${productionId}/subjects/${subjectId}`,
  schedule: (productionId: string) => `productions/${productionId}/schedule`,
  activity: (productionId: string, activityId: string) =>
    `productions/${productionId}/schedule/${activityId}`,
  shotlist: (productionId: string) => `productions/${productionId}/shotlist`,
  shot: (productionId: string, shotId: string) =>
    `productions/${productionId}/shotlist/${shotId}`,
  deliverables: (productionId: string) => `productions/${productionId}/deliverables`,
  deliverable: (productionId: string, deliverableId: string) =>
    `productions/${productionId}/deliverables/${deliverableId}`,
  checklist: (productionId: string) => `productions/${productionId}/checklist`,
  checklistItem: (productionId: string, itemId: string) =>
    `productions/${productionId}/checklist/${itemId}`,
  notes: (productionId: string) => `productions/${productionId}/notes`,
  note: (productionId: string, noteId: string) =>
    `productions/${productionId}/notes/${noteId}`,
} as const;
