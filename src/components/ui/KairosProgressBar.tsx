import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../constants/colors';

interface KairosProgressBarProps {
  value: number; // 0..total
  total: number;
  label?: string;
  color?: string;
  showCount?: boolean;
}

export function KairosProgressBar({
  value,
  total,
  label,
  color = colors.amber.primary,
  showCount = true,
}: KairosProgressBarProps) {
  const pct = total > 0 ? Math.min(1, Math.max(0, value / total)) : 0;

  return (
    <View style={{ width: '100%', gap: 6 }}>
      {(label || showCount) && (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          {label ? (
            <Text style={{ color: colors.text.secondary, fontSize: 12 }}>{label}</Text>
          ) : (
            <View />
          )}
          {showCount ? (
            <Text style={{ color: colors.text.tertiary, fontSize: 12, fontWeight: '600' }}>
              {value}/{total}
            </Text>
          ) : null}
        </View>
      )}
      <View
        style={{
          height: 8,
          backgroundColor: colors.surface3,
          borderRadius: 4,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            width: `${pct * 100}%`,
            height: '100%',
            backgroundColor: color,
            borderRadius: 4,
          }}
        />
      </View>
    </View>
  );
}
