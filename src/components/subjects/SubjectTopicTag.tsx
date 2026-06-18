import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../constants/colors';
import { SubjectTopic, TOPIC_LABELS } from '../../types/subject';

const TOPIC_COLOR: Record<SubjectTopic, string> = {
  culture: colors.topic.culture,
  'hazard-awareness': colors.topic.hazardAwareness,
  'peer-feedback': colors.topic.peerFeedback,
  general: colors.topic.general,
};

export function SubjectTopicTag({ topic }: { topic: SubjectTopic }) {
  const color = TOPIC_COLOR[topic];
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 6,
        backgroundColor: colors.surface3,
      }}
    >
      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color }} />
      <Text style={{ color: colors.text.secondary, fontSize: 11, fontWeight: '600' }}>
        {TOPIC_LABELS[topic]}
      </Text>
    </View>
  );
}
