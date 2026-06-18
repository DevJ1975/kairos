import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosCheckItem } from '../../components/ui/KairosCheckItem';
import { KairosProgressBar } from '../../components/ui/KairosProgressBar';
import { KairosModal } from '../../components/ui/KairosModal';
import { KairosInput } from '../../components/ui/KairosInput';
import { KairosButton } from '../../components/ui/KairosButton';
import { KairosEmptyState } from '../../components/ui/KairosEmptyState';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { useChecklist } from '../../hooks/useChecklist';
import {
  ChecklistPhase,
  ChecklistPriority,
  PHASE_LABELS,
} from '../../types/checklist';
import { PreProductionStackParamList } from '../../navigation/types';

type Props = StackScreenProps<PreProductionStackParamList, 'Checklist'>;

const PRIORITY_COLOR: Record<ChecklistPriority, string> = {
  high: colors.status.error,
  medium: colors.amber.primary,
  low: colors.status.success,
};

export function ChecklistScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const { items, loading, createItem, toggleItem, byPhase, phaseOrder, completedCount, totalCount } =
    useChecklist(productionId);

  const [modalOpen, setModalOpen] = useState(false);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState<ChecklistPhase>('preProdMeeting');
  const [priority, setPriority] = useState<ChecklistPriority>('medium');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!text.trim()) return;
    setSaving(true);
    try {
      await createItem({
        item: text.trim(),
        phase,
        priority,
        completed: false,
        sortOrder: items.length,
      });
      setText('');
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingScreen message="Loading checklist…" />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader
        title="Prep Checklist"
        onBack={() => navigation.goBack()}
        right={
          <Pressable onPress={() => setModalOpen(true)} hitSlop={10}>
            <Ionicons name="add" size={26} color={colors.amber.primary} />
          </Pressable>
        }
      />

      {items.length === 0 ? (
        <KairosEmptyState
          icon="checkbox-outline"
          title="Checklist is empty"
          message="Add prep tasks grouped by phase — before the meeting, before travel, and on-set."
          actionLabel="Add task"
          onAction={() => setModalOpen(true)}
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 18 }}>
          <KairosProgressBar label="Completed" value={completedCount} total={totalCount} color={colors.status.success} />
          {phaseOrder.map((p) =>
            byPhase[p].length === 0 ? null : (
              <View key={p} style={{ gap: 10 }}>
                <Text style={{ color: colors.text.secondary, fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 }}>
                  {PHASE_LABELS[p]}
                </Text>
                {byPhase[p].map((item) => (
                  <KairosCheckItem
                    key={item.id}
                    label={item.item}
                    checked={item.completed}
                    onToggle={() => toggleItem(item)}
                    tone={PRIORITY_COLOR[item.priority]}
                    subtitle={`${item.priority} priority`}
                  />
                ))}
              </View>
            ),
          )}
        </ScrollView>
      )}

      <KairosModal visible={modalOpen} onClose={() => setModalOpen(false)} title="Add task">
        <KairosInput label="Task" value={text} onChangeText={setText} placeholder="e.g. Confirm release forms printed" />

        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase' }}>Phase</Text>
          <View style={{ gap: 8 }}>
            {phaseOrder.map((p) => {
              const active = p === phase;
              return (
                <Pressable key={p} onPress={() => setPhase(p)} style={{ paddingHorizontal: 14, paddingVertical: 11, borderRadius: 9, borderWidth: 1, borderColor: active ? colors.amber.primary : colors.border, backgroundColor: active ? '#1A1200' : colors.surface2 }}>
                  <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontWeight: '600', fontSize: 13 }}>
                    {PHASE_LABELS[p]}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase' }}>Priority</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {(['high', 'medium', 'low'] as ChecklistPriority[]).map((p) => {
              const active = p === priority;
              return (
                <Pressable key={p} onPress={() => setPriority(p)} style={{ flex: 1, paddingVertical: 10, borderRadius: 9, alignItems: 'center', borderWidth: 1, borderColor: active ? colors.amber.primary : colors.border, backgroundColor: active ? '#1A1200' : colors.surface2 }}>
                  <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontWeight: '700', textTransform: 'capitalize' }}>{p}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <KairosButton title="Add task" onPress={handleSave} loading={saving} />
      </KairosModal>
    </View>
  );
}
