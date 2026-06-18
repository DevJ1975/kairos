import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { colors } from '../../constants/colors';

interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({ message }: LoadingScreenProps) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
      }}
    >
      <ActivityIndicator size="large" color={colors.amber.primary} />
      {message ? (
        <Text style={{ color: colors.text.secondary, fontSize: 14 }}>{message}</Text>
      ) : null}
    </View>
  );
}
