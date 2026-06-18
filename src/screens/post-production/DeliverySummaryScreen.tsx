import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosCard } from '../../components/ui/KairosCard';
import { KairosButton } from '../../components/ui/KairosButton';
import { KairosProgressBar } from '../../components/ui/KairosProgressBar';
import { KairosStatusBadge } from '../../components/ui/KairosStatusBadge';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { useDeliverables } from '../../hooks/useDeliverables';
import { useProduction } from '../../hooks/useProduction';
import { exportDeliverySummary } from '../../services/pdf';
import { STAGE_LABELS, DELIVERABLE_TYPE_LABELS } from '../../types/deliverable';
import { PostProductionStackParamList } from '../../navigation/types';

type Props = StackScreenProps<PostProductionStackParamList, 'DeliverySummary'>;

export function DeliverySummaryScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const { production, loading: prodLoading } = useProduction(productionId);
  const { deliverables, loading, deliveredCount, totalCount } = useDeliverables(productionId);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExport = async () => {
    if (!production) return;
    setError(null);
    setBusy(true);
    try {
      await exportDeliverySummary(production, deliverables);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Export failed.');
    } finally {
      setBusy(false);
    }
  };

  if (loading || prodLoading) return <LoadingScreen message="Loading summary…" />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader title="Delivery Summary" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <KairosCard>
          <Text style={{ color: colors.text.primary, fontSize: 18, fontWeight: '700' }}>
            {production?.title ?? 'Production'}
          </Text>
          <Text style={{ color: colors.text.secondary, fontSize: 13, marginTop: 2 }}>
            {production?.client}
          </Text>
          <View style={{ marginTop: 14 }}>
            <KairosProgressBar
              label="Delivered"
              value={deliveredCount}
              total={totalCount}
              color={colors.status.success}
            />
          </View>
        </KairosCard>

        {deliverables.map((d) => (
          <KairosCard key={d.id}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.text.primary, fontSize: 15, fontWeight: '600' }}>{d.title}</Text>
                <Text style={{ color: colors.text.tertiary, fontSize: 12, marginTop: 2 }}>
                  {DELIVERABLE_TYPE_LABELS[d.type]} · {d.language}
                </Text>
              </View>
              <KairosStatusBadge
                label={STAGE_LABELS[d.stage]}
                tone={d.stage === 'delivered' ? 'success' : 'amber'}
              />
            </View>
          </KairosCard>
        ))}

        {error ? <Text style={{ color: colors.status.error, fontSize: 13 }}>{error}</Text> : null}

        <KairosButton
          title="Export PDF"
          icon="share-outline"
          onPress={handleExport}
          loading={busy}
          disabled={!production}
        />
      </ScrollView>
    </View>
  );
}
