import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { colors } from '../constants/colors';
import { ProductionTab } from './types';
import { PreProductionNavigator } from './PreProductionNavigator';
import { OnSetNavigator } from './OnSetNavigator';
import { PostProductionNavigator } from './PostProductionNavigator';

const TABS: { key: ProductionTab; label: string }[] = [
  { key: 'PreProduction', label: 'Pre-Production' },
  { key: 'OnSet', label: 'On-Set' },
  { key: 'PostProduction', label: 'Post' },
];

/**
 * Custom top tab bar (not @react-navigation/bottom-tabs) that switches between
 * the three production-phase stacks. The active tab gets an amber underline.
 */
export function ProductionNavigator({ productionId }: { productionId: string }) {
  const [tab, setTab] = useState<ProductionTab>('PreProduction');

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View
        style={{
          flexDirection: 'row',
          backgroundColor: colors.background,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        }}
      >
        {TABS.map((t) => {
          const active = t.key === tab;
          return (
            <Pressable
              key={t.key}
              onPress={() => setTab(t.key)}
              style={{ flex: 1, alignItems: 'center', paddingTop: 12 }}
            >
              <Text
                style={{
                  color: active ? colors.amber.primary : colors.text.secondary,
                  fontWeight: active ? '700' : '500',
                  fontSize: 14,
                }}
              >
                {t.label}
              </Text>
              <View
                style={{
                  height: 2,
                  width: '70%',
                  marginTop: 10,
                  backgroundColor: active ? colors.amber.primary : 'transparent',
                  borderRadius: 1,
                }}
              />
            </Pressable>
          );
        })}
      </View>

      <View style={{ flex: 1 }}>
        {tab === 'PreProduction' && <PreProductionNavigator productionId={productionId} />}
        {tab === 'OnSet' && <OnSetNavigator productionId={productionId} />}
        {tab === 'PostProduction' && <PostProductionNavigator productionId={productionId} />}
      </View>
    </View>
  );
}
