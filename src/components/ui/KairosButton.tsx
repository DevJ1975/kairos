import React from 'react';
import {
  Pressable,
  Text,
  ActivityIndicator,
  ViewStyle,
  StyleProp,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface KairosButtonProps {
  title: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: StyleProp<ViewStyle>;
  fullWidth?: boolean;
}

const VARIANT_STYLE: Record<
  Variant,
  { bg: string; border: string; text: string }
> = {
  primary: { bg: colors.amber.primary, border: colors.amber.primary, text: '#0A0A0A' },
  secondary: { bg: colors.surface2, border: colors.border, text: colors.text.primary },
  ghost: { bg: 'transparent', border: colors.border, text: colors.text.primary },
  danger: { bg: 'transparent', border: colors.status.error, text: colors.status.error },
};

export function KairosButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  icon,
  style,
  fullWidth = true,
}: KairosButtonProps) {
  const v = VARIANT_STYLE[variant];
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        {
          backgroundColor: v.bg,
          borderColor: v.border,
          borderWidth: 1,
          borderRadius: 12,
          paddingVertical: 14,
          paddingHorizontal: 20,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: isDisabled ? 0.5 : pressed ? 0.85 : 1,
          width: fullWidth ? '100%' : undefined,
          gap: 8,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={v.text} />
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          {icon ? <Ionicons name={icon} size={18} color={v.text} /> : null}
          <Text style={{ color: v.text, fontSize: 16, fontWeight: '600' }}>{title}</Text>
        </View>
      )}
    </Pressable>
  );
}
