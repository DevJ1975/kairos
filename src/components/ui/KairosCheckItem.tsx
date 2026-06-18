import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';

interface KairosCheckItemProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
  subtitle?: string;
  tone?: string; // optional accent color for the check (e.g. priority)
  right?: React.ReactNode;
  onPress?: () => void;
}

export function KairosCheckItem({
  label,
  checked,
  onToggle,
  subtitle,
  tone = colors.status.success,
  right,
  onPress,
}: KairosCheckItemProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: colors.surface1,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        opacity: checked ? 0.65 : 1,
      }}
    >
      <Pressable onPress={onToggle} hitSlop={8}>
        <View
          style={{
            width: 24,
            height: 24,
            borderRadius: 6,
            borderWidth: 2,
            borderColor: checked ? tone : colors.surface3,
            backgroundColor: checked ? tone : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {checked ? <Ionicons name="checkmark" size={16} color="#0A0A0A" /> : null}
        </View>
      </Pressable>
      <Pressable onPress={onPress} disabled={!onPress} style={{ flex: 1 }}>
        <Text
          style={{
            color: colors.text.primary,
            fontSize: 15,
            textDecorationLine: checked ? 'line-through' : 'none',
          }}
        >
          {label}
        </Text>
        {subtitle ? (
          <Text style={{ color: colors.text.tertiary, fontSize: 12, marginTop: 2 }}>
            {subtitle}
          </Text>
        ) : null}
      </Pressable>
      {right ?? null}
    </View>
  );
}
