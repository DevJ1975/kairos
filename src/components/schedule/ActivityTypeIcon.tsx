import React from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';
import { ActivityType } from '../../types/schedule';

const ICON: Record<ActivityType, keyof typeof Ionicons.glyphMap> = {
  setup: 'construct-outline',
  induction: 'shield-checkmark-outline',
  interview: 'mic-outline',
  broll: 'videocam-outline',
  break: 'cafe-outline',
  lunch: 'restaurant-outline',
  wrap: 'checkmark-done-outline',
  other: 'ellipsis-horizontal',
};

export function activityColor(type: ActivityType): string {
  return colors.activity[type];
}

interface ActivityTypeIconProps {
  type: ActivityType;
  size?: number;
}

export function ActivityTypeIcon({ type, size = 18 }: ActivityTypeIconProps) {
  const color = colors.activity[type];
  return (
    <View
      style={{
        width: size + 16,
        height: size + 16,
        borderRadius: (size + 16) / 2,
        backgroundColor: colors.surface3,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Ionicons name={ICON[type]} size={size} color={color} />
    </View>
  );
}
