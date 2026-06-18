import React from 'react';
import { View, ViewStyle, StyleProp, Pressable } from 'react-native';
import { colors } from '../../constants/colors';

interface KairosCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  elevated?: boolean; // surface2 instead of surface1
  amber?: boolean; // amber tinted background for active/highlighted state
  onPress?: () => void;
}

export function KairosCard({
  children,
  style,
  elevated = false,
  amber = false,
  onPress,
}: KairosCardProps) {
  const backgroundColor = amber
    ? '#1A1200' // very dark amber tint for active state
    : elevated
      ? colors.surface2
      : colors.surface1;

  const cardStyle: StyleProp<ViewStyle> = [
    {
      backgroundColor,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: amber ? colors.amber.dark : colors.border,
      padding: 16,
    },
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [cardStyle, { opacity: pressed ? 0.85 : 1 }]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={cardStyle}>{children}</View>;
}
