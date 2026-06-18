import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosDaySelector } from '../../components/ui/KairosDaySelector';
import { KairosModal } from '../../components/ui/KairosModal';
import { KairosInput } from '../../components/ui/KairosInput';
import { KairosButton } from '../../components/ui/KairosButton';
import { KairosEmptyState } from '../../components/ui/KairosEmptyState';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { RunSheetRow } from '../../components/schedule/RunSheetRow';
import { useSchedule } from '../../hooks/useSchedule';
import { useSubjects } from '../../hooks/useSubjects';
import { ActivityType, ACTIVITY_TYPE_LABELS } from '../../types/schedule';
import { PreProductionStackParamList } from '../../navigation/types';

type Props = StackScreenProps<PreProductionStackParamList, 'ScheduleBuilder'>;

const TYPES = Object.keys(ACTIVITY_TYPE_LABELS) as ActivityType[];

export function ScheduleBuilderScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const { activities, loading, createActivity } = useSchedule(productionId);
  const { subjects } = useSubjects(productionId);

  const [day, setDay] = useState<1 | 2>(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [activity, setActivity] = useState('');
  const [type, setType] = useState<ActivityType>('interview');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [location, setLocation] = useState('');
  const [subjectId, setSubjectId] = useState<string | undefined>(undefined);
  const [saving, setSaving] = useState(false);

  const dayActivities = activities.filter((a) => a.day === day);
  const subjectName = (id?: string) => subjects.find((s) => s.id === id)?.name;

  const resetForm = () => {
    setActivity('');
    setType('interview');
    setStartTime('');
    setEndTime('');
    setLocation('');
    setSubjectId(undefined);
  };

  const handleSave = async () => {
    if (!activity.trim() || !startTime.trim() || !endTime.trim()) return;
    setSaving(true);
    try {
      await createActivity({
        day,
        activity: activity.trim(),
        type,
        startTime: startTime.trim(),
        endTime: endTime.trim(),
        location: location.trim() || undefined,
        subjectId,
        status: 'pending',
        sortOrder: dayActivities.length,
      });
      resetForm();
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingScreen message="Loading schedule…" />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader
        title="Schedule Builder"
        onBack={() => navigation.goBack()}
        right={
          <Pressable onPress={() => setModalOpen(true)} hitSlop={10}>
            <Ionicons name="add" size={26} color={colors.amber.primary} />
          </Pressable>
        }
      />
      <View style={{ padding: 16, paddingBottom: 8 }}>
        <KairosDaySelector selectedDay={day} onSelect={setDay} />
      </View>

      {dayActivities.length === 0 ? (
        <KairosEmptyState
          icon="time-outline"
          title={`No activities on Day ${day}`}
          message="Add setup, interviews, b-roll, breaks, and wrap to build the run sheet."
          actionLabel="Add activity"
          onAction={() => setModalOpen(true)}
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }}>
          {dayActivities.map((a) => (
            <RunSheetRow key={a.id} activity={a} state="upcoming" subjectName={subjectName(a.subjectId)} />
          ))}
        </ScrollView>
      )}

      <KairosModal visible={modalOpen} onClose={() => setModalOpen(false)} title={`Add to Day ${day}`}>
        <KairosInput label="Activity" value={activity} onChangeText={setActivity} placeholder="e.g. Interview — Maria" />
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={{ flex: 1 }}>
            <KairosInput label="Start" value={startTime} onChangeText={setStartTime} placeholder="09:00" />
          </View>
          <View style={{ flex: 1 }}>
            <KairosInput label="End" value={endTime} onChangeText={setEndTime} placeholder="09:45" />
          </View>
        </View>

        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase' }}>Type</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {TYPES.map((t) => {
              const active = t === type;
              return (
                <Pressable
                  key={t}
                  onPress={() => setType(t)}
                  style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: active ? colors.amber.primary : colors.border, backgroundColor: active ? '#1A1200' : colors.surface2 }}
                >
                  <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontSize: 13, fontWeight: '600' }}>
                    {ACTIVITY_TYPE_LABELS[t]}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <KairosInput label="Location" value={location} onChangeText={setLocation} placeholder="Optional" />

        {type === 'interview' && subjects.length > 0 ? (
          <View style={{ gap: 8 }}>
            <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase' }}>Link subject</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {subjects.map((s) => {
                const active = s.id === subjectId;
                return (
                  <Pressable
                    key={s.id}
                    onPress={() => setSubjectId(active ? undefined : s.id)}
                    style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: active ? colors.amber.primary : colors.border, backgroundColor: active ? '#1A1200' : colors.surface2 }}
                  >
                    <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontSize: 13 }}>{s.name}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ) : null}

        <KairosButton title="Add activity" onPress={handleSave} loading={saving} />
      </KairosModal>
    </View>
  );
}
