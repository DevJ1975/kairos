import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';
import { ScheduleActivity, ACTIVITY_TYPE_LABELS } from '../../types/schedule';
import { ActivityTypeIcon } from './ActivityTypeIcon';

export type RowState = 'upcoming' | 'active' | 'completed' | 'skipped';

interface RunSheetRowProps {
  activity: ScheduleActivity;
  state: RowState;
  subjectName?: string;
  onPress?: () => void;
}

export function RunSheetRow({ activity, state, subjectName, onPress }: RunSheetRowProps) {
  const isActive = state === 'active';
  const isDone = state === 'completed' || state === 'skipped';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        backgroundColor: isActive ? '#1A1200' : colors.surface1,
        borderWidth: 1,
        borderColor: isActive ? colors.amber.dark : colors.border,
        borderRadius: 12,
        overflow: 'hidden',
        opacity: isDone ? 0.5 : pressed ? 0.9 : 1,
      })}
    >
      {/* Amber active indicator strip */}
      <View style={{ width: 3, backgroundColor: isActive ? colors.amber.primary : 'transparent' }} />

      <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 }}>
        <View style={{ width: 52 }}>
          <Text style={{ color: colors.text.primary, fontSize: 14, fontWeight: '700' }}>
            {activity.startTime}
          </Text>
          <Text style={{ color: colors.text.tertiary, fontSize: 11 }}>{activity.endTime}</Text>
        </View>

        <ActivityTypeIcon type={activity.type} />

        <View style={{ flex: 1 }}>
          <Text
            numberOfLines={1}
            style={{
              color: colors.text.primary,
              fontSize: 15,
              fontWeight: '600',
              textDecorationLine: state === 'skipped' ? 'line-through' : 'none',
            }}
          >
            {activity.activity}
          </Text>
          <Text style={{ color: colors.text.tertiary, fontSize: 12, marginTop: 2 }}>
            {ACTIVITY_TYPE_LABELS[activity.type]}
            {activity.location ? ` · ${activity.location}` : ''}
          </Text>
          {subjectName ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
                marginTop: 4,
                alignSelf: 'flex-start',
                backgroundColor: colors.surface3,
                borderRadius: 6,
                paddingHorizontal: 8,
                paddingVertical: 2,
              }}
            >
              <Ionicons name="person" size={11} color={colors.amber.primary} />
              <Text style={{ color: colors.text.secondary, fontSize: 11 }}>{subjectName}</Text>
            </View>
          ) : null}
        </View>

        {state === 'completed' ? (
          <Ionicons name="checkmark-circle" size={22} color={colors.status.success} />
        ) : state === 'skipped' ? (
          <Ionicons name="close-circle" size={22} color={colors.text.tertiary} />
        ) : (
          <Ionicons name="chevron-forward" size={20} color={colors.text.tertiary} />
        )}
      </View>
    </Pressable>
  );
}
