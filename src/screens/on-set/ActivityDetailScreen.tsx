import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosCard } from '../../components/ui/KairosCard';
import { KairosButton } from '../../components/ui/KairosButton';
import { KairosTextArea } from '../../components/ui/KairosTextArea';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { ActivityTypeIcon } from '../../components/schedule/ActivityTypeIcon';
import { useSchedule } from '../../hooks/useSchedule';
import { useSubjects } from '../../hooks/useSubjects';
import { ACTIVITY_TYPE_LABELS } from '../../types/schedule';
import { OnSetStackParamList } from '../../navigation/types';

type Props = StackScreenProps<OnSetStackParamList, 'ActivityDetail'>;

export function ActivityDetailScreen({ route, navigation }: Props) {
  const { productionId, activityId } = route.params;
  const { activities, loading, markComplete, markSkipped, resetActivity, updateActivity } =
    useSchedule(productionId);
  const { subjects } = useSubjects(productionId);
  const activity = activities.find((a) => a.id === activityId);

  const [notes, setNotes] = useState(activity?.notes ?? '');
  const [notesDirty, setNotesDirty] = useState(false);

  if (loading && !activity) return <LoadingScreen />;
  if (!activity) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <KairosPhaseHeader title="Activity" onBack={() => navigation.goBack()} />
        <Text style={{ color: colors.text.secondary, padding: 24 }}>This activity was removed.</Text>
      </View>
    );
  }

  const subject = subjects.find((s) => s.id === activity.subjectId);

  const saveNotes = async () => {
    await updateActivity(activityId, { notes: notes.trim() });
    setNotesDirty(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader title={activity.activity} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <KairosCard>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <ActivityTypeIcon type={activity.type} size={22} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text.primary, fontSize: 18, fontWeight: '700' }}>
                {activity.startTime} – {activity.endTime}
              </Text>
              <Text style={{ color: colors.text.secondary, fontSize: 13 }}>
                Day {activity.day} · {ACTIVITY_TYPE_LABELS[activity.type]}
              </Text>
            </View>
          </View>
          {activity.location ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12 }}>
              <Ionicons name="location-outline" size={15} color={colors.text.tertiary} />
              <Text style={{ color: colors.text.secondary, fontSize: 13 }}>{activity.location}</Text>
            </View>
          ) : null}
          {subject ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 }}>
              <Ionicons name="person-outline" size={15} color={colors.amber.primary} />
              <Text style={{ color: colors.text.secondary, fontSize: 13 }}>{subject.name}</Text>
            </View>
          ) : null}
        </KairosCard>

        <View style={{ gap: 10 }}>
          {activity.status !== 'completed' ? (
            <KairosButton title="Mark complete" icon="checkmark-circle-outline" onPress={() => markComplete(activityId)} />
          ) : (
            <KairosButton title="Reset to pending" variant="secondary" onPress={() => resetActivity(activityId)} />
          )}
          {activity.status !== 'skipped' ? (
            <KairosButton title="Skip" variant="ghost" icon="play-skip-forward-outline" onPress={() => markSkipped(activityId)} />
          ) : (
            <KairosButton title="Un-skip" variant="secondary" onPress={() => resetActivity(activityId)} />
          )}
        </View>

        <KairosTextArea
          label="Notes"
          value={notes}
          onChangeText={(t) => {
            setNotes(t);
            setNotesDirty(true);
          }}
          placeholder="Anything noteworthy about this activity…"
        />
        {notesDirty ? <KairosButton title="Save notes" variant="secondary" onPress={saveNotes} /> : null}
      </ScrollView>
    </View>
  );
}
