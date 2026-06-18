import React from 'react';
import { StackScreenProps } from '@react-navigation/stack';
import { colors } from '../../constants/colors';
import { PhaseHub } from '../../components/shared/PhaseHub';
import { useSchedule } from '../../hooks/useSchedule';
import { useProductionContext } from '../../context/ProductionContext';
import { OnSetStackParamList } from '../../navigation/types';

type Props = StackScreenProps<OnSetStackParamList, 'OnSetHome'>;

export function OnSetHomeScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const { selectedDay } = useProductionContext();
  const { activities, completedCount } = useSchedule(productionId);
  const dayCount = activities.filter((a) => a.day === selectedDay).length;

  return (
    <PhaseHub
      tiles={[
        {
          icon: 'list-outline',
          label: 'Run Sheet',
          subtitle: `Day ${selectedDay} · ${completedCount} done of ${dayCount}`,
          onPress: () => navigation.navigate('RunSheet', { productionId, day: selectedDay }),
        },
        {
          icon: 'id-card-outline',
          label: 'Subject Cards',
          subtitle: "Today's subjects at a glance",
          accent: colors.teal,
          onPress: () => navigation.navigate('SubjectCards', { productionId }),
        },
        {
          icon: 'checkmark-done-outline',
          label: 'Shot Check-off',
          subtitle: 'Mark shots as captured',
          accent: colors.status.success,
          onPress: () => navigation.navigate('ShotListCheckOff', { productionId }),
        },
        {
          icon: 'create-outline',
          label: 'Quick Notes',
          subtitle: 'Capture on-set notes fast',
          onPress: () => navigation.navigate('QuickNotes', { productionId }),
        },
        {
          icon: 'shield-checkmark-outline',
          label: 'Crew Induction',
          subtitle: 'Safety briefing checklist',
          accent: colors.status.error,
          onPress: () => navigation.navigate('CrewInduction', { productionId }),
        },
      ]}
    />
  );
}
