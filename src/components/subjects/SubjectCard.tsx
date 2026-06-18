import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';
import { Subject, SubjectStatus } from '../../types/subject';
import { KairosCard } from '../ui/KairosCard';
import { KairosStatusBadge, BadgeTone } from '../ui/KairosStatusBadge';
import { SubjectTopicTag } from './SubjectTopicTag';

const STATUS_TONE: Record<SubjectStatus, BadgeTone> = {
  pending: 'neutral',
  confirmed: 'amber',
  completed: 'success',
  cancelled: 'error',
};

const STATUS_LABEL: Record<SubjectStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

interface SubjectCardProps {
  subject: Subject;
  onPress?: () => void;
}

export function SubjectCard({ subject, onPress }: SubjectCardProps) {
  return (
    <KairosCard onPress={onPress}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.text.primary, fontSize: 16, fontWeight: '700' }}>
            {subject.name}
          </Text>
          <Text style={{ color: colors.text.secondary, fontSize: 13, marginTop: 2 }}>
            {subject.role}
            {subject.organization ? ` · ${subject.organization}` : ''}
          </Text>
        </View>
        <KairosStatusBadge label={STATUS_LABEL[subject.status]} tone={STATUS_TONE[subject.status]} />
      </View>

      {subject.topics.length > 0 ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
          {subject.topics.map((t) => (
            <SubjectTopicTag key={t} topic={t} />
          ))}
        </View>
      ) : null}

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 10 }}>
        {subject.timeSlot ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Ionicons name="time-outline" size={14} color={colors.text.tertiary} />
            <Text style={{ color: colors.text.tertiary, fontSize: 12 }}>{subject.timeSlot}</Text>
          </View>
        ) : null}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons
            name={subject.releaseFormSigned ? 'document-text' : 'document-text-outline'}
            size={14}
            color={subject.releaseFormSigned ? colors.status.success : colors.text.tertiary}
          />
          <Text
            style={{
              color: subject.releaseFormSigned ? colors.status.success : colors.text.tertiary,
              fontSize: 12,
            }}
          >
            {subject.releaseFormSigned ? 'Released' : 'No release'}
          </Text>
        </View>
      </View>
    </KairosCard>
  );
}
