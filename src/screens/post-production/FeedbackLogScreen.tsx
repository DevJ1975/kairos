import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { format } from 'date-fns';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosCard } from '../../components/ui/KairosCard';
import { KairosCheckItem } from '../../components/ui/KairosCheckItem';
import { KairosModal } from '../../components/ui/KairosModal';
import { KairosTextArea } from '../../components/ui/KairosTextArea';
import { KairosButton } from '../../components/ui/KairosButton';
import { KairosEmptyState } from '../../components/ui/KairosEmptyState';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { Ionicons } from '@expo/vector-icons';
import { useDeliverables } from '../../hooks/useDeliverables';
import { PostProductionStackParamList } from '../../navigation/types';

type Props = StackScreenProps<PostProductionStackParamList, 'FeedbackLog'>;

export function FeedbackLogScreen({ route, navigation }: Props) {
  const { productionId, deliverableId } = route.params;
  const { deliverables, loading, addFeedbackRound, toggleFeedbackItem } =
    useDeliverables(productionId);
  const deliverable = deliverables.find((d) => d.id === deliverableId);

  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [saving, setSaving] = useState(false);

  const handleAddRound = async () => {
    const items = draft
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (items.length === 0) return;
    setSaving(true);
    try {
      await addFeedbackRound(deliverableId, items);
      setDraft('');
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  if (loading && !deliverable) return <LoadingScreen />;
  if (!deliverable) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <KairosPhaseHeader title="Feedback" onBack={() => navigation.goBack()} />
        <Text style={{ color: colors.text.secondary, padding: 24 }}>This deliverable was removed.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader
        title="Feedback Log"
        subtitle={deliverable.title}
        onBack={() => navigation.goBack()}
        right={
          <Pressable onPress={() => setModalOpen(true)} hitSlop={10}>
            <Ionicons name="add" size={26} color={colors.amber.primary} />
          </Pressable>
        }
      />

      {deliverable.feedbackLog.length === 0 ? (
        <KairosEmptyState
          icon="chatbubble-ellipses-outline"
          title="No feedback rounds"
          message="Log each client review round and check items off as you address them."
          actionLabel="Add round"
          onAction={() => setModalOpen(true)}
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
          {deliverable.feedbackLog.map((round, roundIndex) => {
            const addressed = round.items.filter((i) => i.addressed).length;
            return (
              <KairosCard key={round.round}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
                  <Text style={{ color: colors.text.primary, fontSize: 15, fontWeight: '700' }}>
                    Round {round.round}
                  </Text>
                  <Text style={{ color: colors.text.tertiary, fontSize: 12 }}>
                    {addressed}/{round.items.length} addressed
                    {round.receivedAt ? ` · ${format(round.receivedAt.toDate(), 'MMM d')}` : ''}
                  </Text>
                </View>
                <View style={{ gap: 8 }}>
                  {round.items.map((item, itemIndex) => (
                    <KairosCheckItem
                      key={`${round.round}-${itemIndex}`}
                      label={item.text}
                      checked={item.addressed}
                      onToggle={() => toggleFeedbackItem(deliverableId, roundIndex, itemIndex)}
                    />
                  ))}
                </View>
              </KairosCard>
            );
          })}
        </ScrollView>
      )}

      <KairosModal visible={modalOpen} onClose={() => setModalOpen(false)} title="New feedback round">
        <Text style={{ color: colors.text.secondary, fontSize: 13 }}>
          One feedback item per line.
        </Text>
        <KairosTextArea
          value={draft}
          onChangeText={setDraft}
          placeholder={'Tighten the intro\nFix lower-third spelling\nColor match shot 14'}
          minHeight={140}
        />
        <KairosButton title="Add round" onPress={handleAddRound} loading={saving} />
      </KairosModal>
    </View>
  );
}
