export const colors = {
  // Surfaces — dark-first
  background: '#0A0A0A',
  surface1: '#141414',
  surface2: '#1E1E1E',
  surface3: '#282828',
  border: '#2A2A2A',

  // Brand — amber primary (the golden/decisive moment)
  amber: {
    primary: '#F59E0B',
    light: '#FCD34D',
    dark: '#D97706',
  },

  // Secondary — Trainovate family teal
  teal: '#00B4D8',

  // Text
  text: {
    primary: '#FFFFFF',
    secondary: '#9CA3AF',
    tertiary: '#6B7280',
  },

  // Semantic
  status: {
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#00B4D8',
  },

  // Topic tags — matches original production doc color coding
  topic: {
    culture: '#1D4ED8', // Blue
    hazardAwareness: '#D97706', // Amber
    peerFeedback: '#15803D', // Green
    general: '#6B7280', // Gray
  },

  // Activity type colors for run sheet rows
  activity: {
    interview: '#F59E0B', // Amber — high value
    broll: '#00B4D8', // Teal
    setup: '#6B7280', // Gray
    induction: '#EF4444', // Red — safety critical
    break: '#374151', // Dark gray
    lunch: '#374151',
    wrap: '#22C55E', // Green — completion
    other: '#6B7280',
  },
} as const;

export type Colors = typeof colors;
