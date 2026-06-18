import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';
import { KairosCard } from '../ui/KairosCard';

export interface HubTile {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  subtitle?: string;
  accent?: string;
  onPress: () => void;
}

interface PhaseHubProps {
  tiles: HubTile[];
  footer?: React.ReactNode;
}

export function PhaseHub({ tiles, footer }: PhaseHubProps) {
  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 16, gap: 12 }}
    >
      {tiles.map((tile) => (
        <KairosCard key={tile.label} onPress={tile.onPress}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: colors.surface3,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name={tile.icon} size={22} color={tile.accent ?? colors.amber.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text.primary, fontSize: 16, fontWeight: '700' }}>
                {tile.label}
              </Text>
              {tile.subtitle ? (
                <Text style={{ color: colors.text.secondary, fontSize: 13, marginTop: 2 }}>
                  {tile.subtitle}
                </Text>
              ) : null}
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.text.tertiary} />
          </View>
        </KairosCard>
      ))}
      {footer}
    </ScrollView>
  );
}
