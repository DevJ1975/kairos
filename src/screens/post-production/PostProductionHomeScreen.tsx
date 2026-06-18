import React from 'react';
import { StackScreenProps } from '@react-navigation/stack';
import { colors } from '../../constants/colors';
import { PhaseHub } from '../../components/shared/PhaseHub';
import { useDeliverables } from '../../hooks/useDeliverables';
import { PostProductionStackParamList } from '../../navigation/types';

type Props = StackScreenProps<PostProductionStackParamList, 'PostProductionHome'>;

export function PostProductionHomeScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const { totalCount, deliveredCount } = useDeliverables(productionId);

  return (
    <PhaseHub
      tiles={[
        {
          icon: 'grid-outline',
          label: 'Deliverables Board',
          subtitle: `${deliveredCount}/${totalCount} delivered`,
          onPress: () => navigation.navigate('DeliverablesBoard', { productionId }),
        },
        {
          icon: 'document-text-outline',
          label: 'Delivery Summary',
          subtitle: 'Export a client-ready PDF',
          accent: colors.teal,
          onPress: () => navigation.navigate('DeliverySummary', { productionId }),
        },
      ]}
    />
  );
}
