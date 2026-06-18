import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { Timestamp } from 'firebase/firestore';
import { isValid, parseISO } from 'date-fns';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosModal } from '../../components/ui/KairosModal';
import { KairosInput } from '../../components/ui/KairosInput';
import { KairosButton } from '../../components/ui/KairosButton';
import { KairosEmptyState } from '../../components/ui/KairosEmptyState';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { DeliverableCard } from '../../components/deliverables/DeliverableCard';
import { StageColumn } from '../../components/deliverables/StageColumn';
import { useDeliverables } from '../../hooks/useDeliverables';
import {
  DeliverableType,
  DeliverableLanguage,
  DELIVERABLE_TYPE_LABELS,
} from '../../types/deliverable';
import { PostProductionStackParamList } from '../../navigation/types';

type Props = StackScreenProps<PostProductionStackParamList, 'DeliverablesBoard'>;

const TYPES = Object.keys(DELIVERABLE_TYPE_LABELS) as DeliverableType[];
const LANGUAGES: DeliverableLanguage[] = ['english', 'spanish', 'bilingual'];

export function DeliverablesBoardScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const { byStage, loading, createDeliverable, totalCount } = useDeliverables(productionId);

  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<DeliverableType>('video');
  const [language, setLanguage] = useState<DeliverableLanguage>('english');
  const [dueDate, setDueDate] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) return;
    setSaving(true);
    try {
      const due = dueDate.trim() ? parseISO(dueDate.trim()) : null;
      await createDeliverable({
        title: title.trim(),
        type,
        language,
        stage: 'logging',
        dueDate: due && isValid(due) ? Timestamp.fromDate(due) : undefined,
        stageHistory: [{ stage: 'logging', timestamp: Timestamp.now() }],
        feedbackLog: [],
      });
      setTitle('');
      setDueDate('');
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingScreen message="Loading deliverables…" />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader
        title="Deliverables"
        onBack={() => navigation.goBack()}
        right={
          <Pressable onPress={() => setModalOpen(true)} hitSlop={10}>
            <Ionicons name="add" size={26} color={colors.amber.primary} />
          </Pressable>
        }
      />

      {totalCount === 0 ? (
        <KairosEmptyState
          icon="grid-outline"
          title="No deliverables yet"
          message="Add the videos, eLearning modules, and assets you'll deliver, then move them across the pipeline."
          actionLabel="Add deliverable"
          onAction={() => setModalOpen(true)}
        />
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ padding: 16 }}
        >
          {byStage.map(({ stage, items }) => (
            <StageColumn key={stage} stage={stage} count={items.length}>
              {items.length === 0 ? (
                <Text style={{ color: colors.text.tertiary, fontSize: 12, paddingVertical: 8 }}>—</Text>
              ) : (
                items.map((d) => (
                  <DeliverableCard
                    key={d.id}
                    deliverable={d}
                    compact
                    onPress={() => navigation.navigate('DeliverableDetail', { productionId, deliverableId: d.id })}
                  />
                ))
              )}
            </StageColumn>
          ))}
        </ScrollView>
      )}

      <KairosModal visible={modalOpen} onClose={() => setModalOpen(false)} title="Add deliverable">
        <KairosInput label="Title" value={title} onChangeText={setTitle} placeholder="e.g. Safety Culture — 8 min cut" />

        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase' }}>Type</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {TYPES.map((t) => {
              const active = t === type;
              return (
                <Pressable key={t} onPress={() => setType(t)} style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: active ? colors.amber.primary : colors.border, backgroundColor: active ? '#1A1200' : colors.surface2 }}>
                  <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontSize: 13, fontWeight: '600' }}>
                    {DELIVERABLE_TYPE_LABELS[t]}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase' }}>Language</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {LANGUAGES.map((l) => {
              const active = l === language;
              return (
                <Pressable key={l} onPress={() => setLanguage(l)} style={{ flex: 1, paddingVertical: 10, borderRadius: 9, alignItems: 'center', borderWidth: 1, borderColor: active ? colors.amber.primary : colors.border, backgroundColor: active ? '#1A1200' : colors.surface2 }}>
                  <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontWeight: '600', textTransform: 'capitalize', fontSize: 13 }}>{l}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <KairosInput label="Due date" value={dueDate} onChangeText={setDueDate} placeholder="YYYY-MM-DD (optional)" autoCapitalize="none" />
        <KairosButton title="Add deliverable" onPress={handleSave} loading={saving} />
      </KairosModal>
    </View>
  );
}
