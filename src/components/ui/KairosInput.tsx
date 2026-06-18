import React, { useState } from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { colors } from '../../constants/colors';

interface KairosInputProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
}

export function KairosInput({ label, error, hint, style, ...rest }: KairosInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={{ width: '100%', gap: 6 }}>
      {label ? (
        <Text
          style={{
            color: colors.text.secondary,
            fontSize: 12,
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: 0.5,
          }}
        >
          {label}
        </Text>
      ) : null}
      <TextInput
        placeholderTextColor={colors.text.tertiary}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
          {
            backgroundColor: colors.surface2,
            borderWidth: 1,
            borderColor: error
              ? colors.status.error
              : focused
                ? colors.amber.primary
                : colors.border,
            borderRadius: 10,
            paddingHorizontal: 14,
            paddingVertical: 12,
            color: colors.text.primary,
            fontSize: 16,
          },
          style,
        ]}
        {...rest}
      />
      {error ? (
        <Text style={{ color: colors.status.error, fontSize: 12 }}>{error}</Text>
      ) : hint ? (
        <Text style={{ color: colors.text.tertiary, fontSize: 12 }}>{hint}</Text>
      ) : null}
    </View>
  );
}
