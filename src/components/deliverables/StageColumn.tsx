import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../constants/colors';
import { DeliverableStage, STAGE_LABELS } from '../../types/deliverable';

interface StageColumnProps {
  stage: DeliverableStage;
  count: number;
  children: React.ReactNode;
}

export function StageColumn({ stage, count, children }: StageColumnProps) {
  return (
    <View style={{ width: 244, marginRight: 12 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 4,
          marginBottom: 10,
        }}
      >
        <Text style={{ color: colors.text.primary, fontSize: 14, fontWeight: '700' }}>
          {STAGE_LABELS[stage]}
        </Text>
        <View
          style={{
            minWidth: 22,
            height: 22,
            borderRadius: 11,
            paddingHorizontal: 6,
            backgroundColor: colors.surface3,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '700' }}>
            {count}
          </Text>
        </View>
      </View>
      <View style={{ gap: 10 }}>{children}</View>
    </View>
  );
}
