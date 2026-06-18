import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosProgressBar } from '../../components/ui/KairosProgressBar';
import { KairosEmptyState } from '../../components/ui/KairosEmptyState';
import { KairosModal } from '../../components/ui/KairosModal';
import { KairosInput } from '../../components/ui/KairosInput';
import { KairosButton } from '../../components/ui/KairosButton';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { SubjectCard } from '../../components/subjects/SubjectCard';
import { Ionicons } from '@expo/vector-icons';
import { useSubjects } from '../../hooks/useSubjects';
import { Subject, SubjectTopic, TOPIC_LABELS } from '../../types/subject';
import { PreProductionStackParamList } from '../../navigation/types';

type Props = StackScreenProps<PreProductionStackParamList, 'SubjectRoster'>;

const ALL_TOPICS: SubjectTopic[] = ['culture', 'hazard-awareness', 'peer-feedback', 'general'];
const DAYS: { value: 0 | 1 | 2; label: string }[] = [
  { value: 1, label: 'Day 1' },
  { value: 2, label: 'Day 2' },
  { value: 0, label: 'Flex' },
];

export function SubjectRosterScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const {
    subjects,
    loading,
    createSubject,
    confirmedCount,
    releasedCount,
    day1Subjects,
    day2Subjects,
    flexSubjects,
  } = useSubjects(productionId);

  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [organization, setOrganization] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [day, setDay] = useState<0 | 1 | 2>(1);
  const [topics, setTopics] = useState<SubjectTopic[]>([]);
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setName('');
    setRole('');
    setOrganization('');
    setPhone('');
    setEmail('');
    setDay(1);
    setTopics([]);
  };

  const toggleTopic = (t: SubjectTopic) =>
    setTopics((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const handleSave = async () => {
    if (!name.trim() || !role.trim()) return;
    setSaving(true);
    try {
      await createSubject({
        name: name.trim(),
        role: role.trim(),
        organization: organization.trim() || undefined,
        phone: phone.trim() || undefined,
        email: email.trim() || undefined,
        day,
        status: 'pending',
        topics,
        releaseFormSigned: false,
      });
      resetForm();
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const openDetail = (subject: Subject) =>
    navigation.navigate('SubjectDetail', { productionId, subjectId: subject.id });

  if (loading) return <LoadingScreen message="Loading subjects…" />;

  const renderGroup = (label: string, list: Subject[]) =>
    list.length === 0 ? null : (
      <View key={label} style={{ gap: 10 }}>
        <Text style={{ color: colors.text.secondary, fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 }}>
          {label}
        </Text>
        {list.map((s) => (
          <SubjectCard key={s.id} subject={s} onPress={() => openDetail(s)} />
        ))}
      </View>
    );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader
        title="Subject Roster"
        onBack={() => navigation.goBack()}
        right={
          <Pressable onPress={() => setModalOpen(true)} hitSlop={10}>
            <Ionicons name="add" size={26} color={colors.amber.primary} />
          </Pressable>
        }
      />

      {subjects.length === 0 ? (
        <KairosEmptyState
          icon="people-outline"
          title="No subjects yet"
          message="Add the people you'll interview or feature in this production."
          actionLabel="Add subject"
          onAction={() => setModalOpen(true)}
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 18 }}>
          <View style={{ gap: 10 }}>
            <KairosProgressBar label="Confirmed" value={confirmedCount} total={subjects.length} />
            <KairosProgressBar
              label="Release forms"
              value={releasedCount}
              total={subjects.length}
              color={colors.status.success}
            />
          </View>
          {renderGroup('Day 1', day1Subjects)}
          {renderGroup('Day 2', day2Subjects)}
          {renderGroup('Flex / TBD', flexSubjects)}
        </ScrollView>
      )}

      <KairosModal visible={modalOpen} onClose={() => setModalOpen(false)} title="Add subject">
        <KairosInput label="Name" value={name} onChangeText={setName} placeholder="Full name" />
        <KairosInput label="Role" value={role} onChangeText={setRole} placeholder="Title / role" />
        <KairosInput label="Organization" value={organization} onChangeText={setOrganization} placeholder="Optional" />
        <KairosInput label="Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="Optional" />
        <KairosInput label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="Optional" />

        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase' }}>Day</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {DAYS.map((d) => {
              const active = d.value === day;
              return (
                <Pressable
                  key={d.value}
                  onPress={() => setDay(d.value)}
                  style={{ flex: 1, paddingVertical: 10, borderRadius: 9, alignItems: 'center', borderWidth: 1, borderColor: active ? colors.amber.primary : colors.border, backgroundColor: active ? '#1A1200' : colors.surface2 }}
                >
                  <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontWeight: '700' }}>{d.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase' }}>Topics</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {ALL_TOPICS.map((t) => {
              const active = topics.includes(t);
              return (
                <Pressable
                  key={t}
                  onPress={() => toggleTopic(t)}
                  style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: active ? colors.amber.primary : colors.border, backgroundColor: active ? '#1A1200' : colors.surface2 }}
                >
                  <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontSize: 13, fontWeight: '600' }}>
                    {TOPIC_LABELS[t]}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <KairosButton title="Add subject" onPress={handleSave} loading={saving} />
      </KairosModal>
    </View>
  );
}
