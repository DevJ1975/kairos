import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosCard } from '../../components/ui/KairosCard';
import { KairosButton } from '../../components/ui/KairosButton';
import { KairosTextArea } from '../../components/ui/KairosTextArea';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { SubjectTopicTag } from '../../components/subjects/SubjectTopicTag';
import { useSubjects } from '../../hooks/useSubjects';
import { SubjectStatus } from '../../types/subject';
import { PreProductionStackParamList } from '../../navigation/types';

type Props = StackScreenProps<PreProductionStackParamList, 'SubjectDetail'>;

const STATUSES: SubjectStatus[] = ['pending', 'confirmed', 'completed', 'cancelled'];
const STATUS_LABEL: Record<SubjectStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export function SubjectDetailScreen({ route, navigation }: Props) {
  const { productionId, subjectId } = route.params;
  const { subjects, loading, updateSubject, signReleaseForm, deleteSubject } =
    useSubjects(productionId);
  const subject = subjects.find((s) => s.id === subjectId);

  const [notes, setNotes] = useState(subject?.notes ?? '');
  const [notesDirty, setNotesDirty] = useState(false);

  if (loading && !subject) return <LoadingScreen />;

  if (!subject) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <KairosPhaseHeader title="Subject" onBack={() => navigation.goBack()} />
        <Text style={{ color: colors.text.secondary, padding: 24 }}>This subject was removed.</Text>
      </View>
    );
  }

  const saveNotes = async () => {
    await updateSubject(subjectId, { notes: notes.trim() });
    setNotesDirty(false);
  };

  const remove = async () => {
    await deleteSubject(subjectId);
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader title={subject.name} subtitle={subject.role} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <KairosCard>
          {subject.organization ? (
            <Text style={{ color: colors.text.secondary, fontSize: 14 }}>{subject.organization}</Text>
          ) : null}
          {subject.timeSlot ? (
            <Text style={{ color: colors.text.tertiary, fontSize: 13, marginTop: 4 }}>
              Scheduled {subject.timeSlot} · Day {subject.day === 0 ? 'Flex' : subject.day}
            </Text>
          ) : (
            <Text style={{ color: colors.text.tertiary, fontSize: 13, marginTop: 4 }}>
              Day {subject.day === 0 ? 'Flex' : subject.day}
            </Text>
          )}
          {subject.topics.length > 0 ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
              {subject.topics.map((t) => (
                <SubjectTopicTag key={t} topic={t} />
              ))}
            </View>
          ) : null}
        </KairosCard>

        {subject.phone || subject.email ? (
          <KairosCard>
            <Text style={{ color: colors.text.tertiary, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
              Contact
            </Text>
            {subject.phone ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4 }}>
                <Ionicons name="call-outline" size={16} color={colors.text.secondary} />
                <Text style={{ color: colors.text.primary, fontSize: 14 }}>{subject.phone}</Text>
              </View>
            ) : null}
            {subject.email ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4 }}>
                <Ionicons name="mail-outline" size={16} color={colors.text.secondary} />
                <Text style={{ color: colors.text.primary, fontSize: 14 }}>{subject.email}</Text>
              </View>
            ) : null}
          </KairosCard>
        ) : null}

        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Status
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {STATUSES.map((s) => {
              const active = s === subject.status;
              return (
                <Pressable
                  key={s}
                  onPress={() => updateSubject(subjectId, { status: s })}
                  style={{ paddingHorizontal: 14, paddingVertical: 9, borderRadius: 9, borderWidth: 1, borderColor: active ? colors.amber.primary : colors.border, backgroundColor: active ? '#1A1200' : colors.surface2 }}
                >
                  <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontWeight: '600', fontSize: 13 }}>
                    {STATUS_LABEL[s]}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <KairosCard>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text.primary, fontSize: 15, fontWeight: '700' }}>Release form</Text>
              <Text style={{ color: colors.text.tertiary, fontSize: 12, marginTop: 2 }}>
                {subject.releaseFormSigned && subject.releaseFormAt
                  ? `Signed ${format(subject.releaseFormAt.toDate(), 'MMM d, yyyy')}`
                  : 'Not yet signed'}
              </Text>
            </View>
            {subject.releaseFormSigned ? (
              <Ionicons name="checkmark-circle" size={28} color={colors.status.success} />
            ) : (
              <KairosButton
                title="Mark signed"
                fullWidth={false}
                onPress={() => signReleaseForm(subjectId)}
              />
            )}
          </View>
        </KairosCard>

        <KairosTextArea
          label="Notes"
          value={notes}
          onChangeText={(t) => {
            setNotes(t);
            setNotesDirty(true);
          }}
          placeholder="Interview angles, logistics, reminders…"
        />
        {notesDirty ? <KairosButton title="Save notes" variant="secondary" onPress={saveNotes} /> : null}

        <KairosButton title="Delete subject" variant="danger" icon="trash-outline" onPress={remove} />
      </ScrollView>
    </View>
  );
}
