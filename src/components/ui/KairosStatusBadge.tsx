import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../constants/colors';

export type BadgeTone = 'neutral' | 'success' | 'warning' | 'amber' | 'error' | 'info';

const TONE_CONFIG: Record<BadgeTone, { color: string; bg: string }> = {
  neutral: { color: colors.text.secondary, bg: colors.surface3 },
  success: { color: colors.status.success, bg: '#0A1F0A' },
  warning: { color: colors.amber.dark, bg: '#1A1200' },
  amber: { color: colors.amber.dark, bg: '#1A1200' },
  error: { color: colors.status.error, bg: '#1F0A0A' },
  info: { color: colors.teal, bg: '#06222A' },
};

interface KairosStatusBadgeProps {
  label: string;
  tone?: BadgeTone;
}

export function KairosStatusBadge({ label, tone = 'neutral' }: KairosStatusBadgeProps) {
  const config = TONE_CONFIG[tone];
  return (
    <View
      style={{
        backgroundColor: config.bg,
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 3,
        alignSelf: 'flex-start',
      }}
    >
      <Text style={{ color: config.color, fontSize: 11, fontWeight: '600' }}>{label}</Text>
    </View>
  );
}
