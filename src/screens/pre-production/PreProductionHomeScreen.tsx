import React from 'react';
import { StackScreenProps } from '@react-navigation/stack';
import { colors } from '../../constants/colors';
import { PhaseHub } from '../../components/shared/PhaseHub';
import { useSubjects } from '../../hooks/useSubjects';
import { useShotList } from '../../hooks/useShotList';
import { useChecklist } from '../../hooks/useChecklist';
import { PreProductionStackParamList } from '../../navigation/types';

type Props = StackScreenProps<PreProductionStackParamList, 'PreProductionHome'>;

export function PreProductionHomeScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const { subjects, confirmedCount } = useSubjects(productionId);
  const { shots, capturedCount } = useShotList(productionId);
  const { completedCount, totalCount } = useChecklist(productionId);

  return (
    <PhaseHub
      tiles={[
        {
          icon: 'people-outline',
          label: 'Subject Roster',
          subtitle: `${confirmedCount}/${subjects.length} confirmed`,
          onPress: () => navigation.navigate('SubjectRoster', { productionId }),
        },
        {
          icon: 'time-outline',
          label: 'Schedule Builder',
          subtitle: 'Build the day-by-day run sheet',
          accent: colors.teal,
          onPress: () => navigation.navigate('ScheduleBuilder', { productionId }),
        },
        {
          icon: 'videocam-outline',
          label: 'Shot List',
          subtitle: `${capturedCount}/${shots.length} captured`,
          accent: colors.teal,
          onPress: () => navigation.navigate('ShotList', { productionId }),
        },
        {
          icon: 'checkbox-outline',
          label: 'Prep Checklist',
          subtitle: `${completedCount}/${totalCount} done`,
          accent: colors.status.success,
          onPress: () => navigation.navigate('Checklist', { productionId }),
        },
        {
          icon: 'call-outline',
          label: 'Contact Directory',
          subtitle: 'Subjects with phone or email',
          onPress: () => navigation.navigate('ContactDirectory', { productionId }),
        },
      ]}
    />
  );
}
