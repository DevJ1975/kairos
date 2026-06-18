import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';
import { KairosButton } from './KairosButton';

interface KairosEmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function KairosEmptyState({
  icon = 'documents-outline',
  title,
  message,
  actionLabel,
  onAction,
}: KairosEmptyStateProps) {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 32,
        paddingVertical: 48,
        gap: 12,
      }}
    >
      <View
        style={{
          width: 64,
          height: 64,
          borderRadius: 32,
          backgroundColor: colors.surface2,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Ionicons name={icon} size={30} color={colors.text.tertiary} />
      </View>
      <Text
        style={{
          color: colors.text.primary,
          fontSize: 18,
          fontWeight: '700',
          textAlign: 'center',
        }}
      >
        {title}
      </Text>
      {message ? (
        <Text style={{ color: colors.text.secondary, fontSize: 14, textAlign: 'center' }}>
          {message}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <View style={{ marginTop: 8, minWidth: 200 }}>
          <KairosButton title={actionLabel} onPress={onAction} icon="add" />
        </View>
      ) : null}
    </View>
  );
}
