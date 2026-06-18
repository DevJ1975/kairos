import React, { useState } from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { colors } from '../../constants/colors';

interface KairosTextAreaProps extends TextInputProps {
  label?: string;
  error?: string;
  minHeight?: number;
}

export function KairosTextArea({
  label,
  error,
  minHeight = 96,
  style,
  ...rest
}: KairosTextAreaProps) {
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
        multiline
        textAlignVertical="top"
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
            minHeight,
          },
          style,
        ]}
        {...rest}
      />
      {error ? <Text style={{ color: colors.status.error, fontSize: 12 }}>{error}</Text> : null}
    </View>
  );
}
