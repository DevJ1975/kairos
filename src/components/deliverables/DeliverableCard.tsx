import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { colors } from '../../constants/colors';
import { Deliverable, DELIVERABLE_TYPE_LABELS } from '../../types/deliverable';
import { KairosCard } from '../ui/KairosCard';

interface DeliverableCardProps {
  deliverable: Deliverable;
  onPress?: () => void;
  compact?: boolean;
}

export function DeliverableCard({ deliverable, onPress, compact = false }: DeliverableCardProps) {
  const openFeedback = deliverable.feedbackLog
    .flatMap((r) => r.items)
    .filter((i) => !i.addressed).length;

  return (
    <KairosCard onPress={onPress} style={compact ? { padding: 12, width: 220 } : undefined}>
      <Text
        numberOfLines={2}
        style={{ color: colors.text.primary, fontSize: 15, fontWeight: '700' }}
      >
        {deliverable.title}
      </Text>
      <Text style={{ color: colors.text.tertiary, fontSize: 12, marginTop: 3 }}>
        {DELIVERABLE_TYPE_LABELS[deliverable.type]} · {deliverable.language}
      </Text>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 10 }}>
        {deliverable.dueDate ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Ionicons name="calendar-outline" size={13} color={colors.text.tertiary} />
            <Text style={{ color: colors.text.tertiary, fontSize: 12 }}>
              {format(deliverable.dueDate.toDate(), 'MMM d')}
            </Text>
          </View>
        ) : null}
        {openFeedback > 0 ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Ionicons name="chatbubble-ellipses-outline" size={13} color={colors.amber.primary} />
            <Text style={{ color: colors.amber.primary, fontSize: 12, fontWeight: '600' }}>
              {openFeedback} open
            </Text>
          </View>
        ) : null}
      </View>
    </KairosCard>
  );
}
