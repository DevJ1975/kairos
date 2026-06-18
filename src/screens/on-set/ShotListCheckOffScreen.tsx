import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosCheckItem } from '../../components/ui/KairosCheckItem';
import { KairosProgressBar } from '../../components/ui/KairosProgressBar';
import { KairosEmptyState } from '../../components/ui/KairosEmptyState';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { useShotList } from '../../hooks/useShotList';
import { ShotListItem } from '../../types/shotlist';
import { OnSetStackParamList } from '../../navigation/types';

type Props = StackScreenProps<OnSetStackParamList, 'ShotListCheckOff'>;

const PRIORITY_COLOR: Record<ShotListItem['priority'], string> = {
  high: colors.status.error,
  medium: colors.amber.primary,
  low: colors.status.success,
};

export function ShotListCheckOffScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const { shots, loading, setStatus, onsiteShots, stockShots, capturedCount } =
    useShotList(productionId);

  if (loading) return <LoadingScreen message="Loading shots…" />;

  const renderItem = (shot: ShotListItem) => {
    const captured = shot.status === 'captured';
    return (
      <KairosCheckItem
        key={shot.id}
        label={shot.description}
        subtitle={`${shot.priority} priority${shot.location ? ` · ${shot.location}` : ''}`}
        checked={captured}
        tone={PRIORITY_COLOR[shot.priority]}
        onToggle={() => setStatus(shot.id, captured ? 'pending' : 'captured')}
      />
    );
  };

  const renderGroup = (label: string, list: ShotListItem[]) =>
    list.length === 0 ? null : (
      <View key={label} style={{ gap: 10 }}>
        <Text style={{ color: colors.text.secondary, fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 }}>
          {label}
        </Text>
        {list.map(renderItem)}
      </View>
    );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader title="Shot Check-off" onBack={() => navigation.goBack()} />
      {shots.length === 0 ? (
        <KairosEmptyState
          icon="checkmark-done-outline"
          title="No shots to check off"
          message="Add shots in the Pre-Production shot list first."
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 18 }}>
          <KairosProgressBar label="Captured" value={capturedCount} total={shots.length} color={colors.status.success} />
          {renderGroup('On-site', onsiteShots)}
          {renderGroup('Stock', stockShots)}
        </ScrollView>
      )}
    </View>
  );
}
