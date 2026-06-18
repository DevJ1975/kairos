import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { colors } from '../../constants/colors';

interface KairosDaySelectorProps {
  selectedDay: 1 | 2;
  onSelect: (day: 1 | 2) => void;
  shootDays?: number;
}

export function KairosDaySelector({
  selectedDay,
  onSelect,
  shootDays = 2,
}: KairosDaySelectorProps) {
  const days: (1 | 2)[] = shootDays >= 2 ? [1, 2] : [1];

  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: colors.surface2,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 4,
        gap: 4,
      }}
    >
      {days.map((day) => {
        const active = day === selectedDay;
        return (
          <Pressable
            key={day}
            onPress={() => onSelect(day)}
            style={{
              flex: 1,
              paddingVertical: 10,
              borderRadius: 9,
              backgroundColor: active ? colors.amber.primary : 'transparent',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                color: active ? '#0A0A0A' : colors.text.secondary,
                fontWeight: '700',
                fontSize: 14,
              }}
            >
              Day {day}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
