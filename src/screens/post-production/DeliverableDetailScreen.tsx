import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosCard } from '../../components/ui/KairosCard';
import { KairosButton } from '../../components/ui/KairosButton';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { useDeliverables } from '../../hooks/useDeliverables';
import {
  STAGE_ORDER,
  STAGE_LABELS,
  DELIVERABLE_TYPE_LABELS,
} from '../../types/deliverable';
import { PostProductionStackParamList } from '../../navigation/types';

type Props = StackScreenProps<PostProductionStackParamList, 'DeliverableDetail'>;

export function DeliverableDetailScreen({ route, navigation }: Props) {
  const { productionId, deliverableId } = route.params;
  const { deliverables, loading, advanceStage, deleteDeliverable } = useDeliverables(productionId);
  const deliverable = deliverables.find((d) => d.id === deliverableId);

  if (loading && !deliverable) return <LoadingScreen />;
  if (!deliverable) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <KairosPhaseHeader title="Deliverable" onBack={() => navigation.goBack()} />
        <Text style={{ color: colors.text.secondary, padding: 24 }}>This deliverable was removed.</Text>
      </View>
    );
  }

  const history = [...deliverable.stageHistory].sort(
    (a, b) => (a.timestamp?.toMillis() ?? 0) - (b.timestamp?.toMillis() ?? 0),
  );

  const remove = async () => {
    await deleteDeliverable(deliverableId);
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader title={deliverable.title} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <KairosCard>
          <Text style={{ color: colors.text.secondary, fontSize: 13 }}>
            {DELIVERABLE_TYPE_LABELS[deliverable.type]} · {deliverable.language}
          </Text>
          {deliverable.dueDate ? (
            <Text style={{ color: colors.text.tertiary, fontSize: 13, marginTop: 4 }}>
              Due {format(deliverable.dueDate.toDate(), 'MMM d, yyyy')}
            </Text>
          ) : null}
        </KairosCard>

        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Stage
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {STAGE_ORDER.map((s) => {
              const active = s === deliverable.stage;
              return (
                <Pressable
                  key={s}
                  onPress={() => {
                    if (s !== deliverable.stage) advanceStage(deliverableId, s);
                  }}
                  style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: active ? colors.amber.primary : colors.border, backgroundColor: active ? '#1A1200' : colors.surface2 }}
                >
                  <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontSize: 13, fontWeight: '600' }}>
                    {STAGE_LABELS[s]}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: 10 }}>
          <KairosButton
            title="Feedback log"
            variant="secondary"
            icon="chatbubble-ellipses-outline"
            onPress={() => navigation.navigate('FeedbackLog', { productionId, deliverableId })}
          />
          <KairosButton
            title="Translation & LMS"
            variant="secondary"
            icon="language-outline"
            onPress={() => navigation.navigate('TranslationTracker', { productionId, deliverableId })}
          />
        </View>

        <KairosCard>
          <Text style={{ color: colors.text.tertiary, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>
            Stage history
          </Text>
          {history.length === 0 ? (
            <Text style={{ color: colors.text.tertiary, fontSize: 13 }}>No transitions yet.</Text>
          ) : (
            history.map((entry, i) => (
              <View key={`${entry.stage}-${i}`} style={{ flexDirection: 'row', gap: 10, paddingVertical: 6 }}>
                <Ionicons name="ellipse" size={10} color={colors.amber.primary} style={{ marginTop: 4 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.text.primary, fontSize: 14, fontWeight: '600' }}>
                    {STAGE_LABELS[entry.stage]}
                  </Text>
                  {entry.timestamp ? (
                    <Text style={{ color: colors.text.tertiary, fontSize: 12 }}>
                      {format(entry.timestamp.toDate(), 'MMM d, yyyy · HH:mm')}
                    </Text>
                  ) : null}
                </View>
              </View>
            ))
          )}
        </KairosCard>

        <KairosButton title="Delete deliverable" variant="danger" icon="trash-outline" onPress={remove} />
      </ScrollView>
    </View>
  );
}
