import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackScreenProps } from '@react-navigation/stack';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { ProductionProvider } from '../../context/ProductionContext';
import { ProductionNavigator } from '../../navigation/ProductionNavigator';
import { useProduction } from '../../hooks/useProduction';
import { MainStackParamList } from '../../navigation/types';

type Props = StackScreenProps<MainStackParamList, 'ProductionDetail'>;

export function ProductionDashboardScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const { production } = useProduction(productionId);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <KairosPhaseHeader
        title={production?.title ?? 'Production'}
        subtitle={production?.client}
        onBack={() => navigation.goBack()}
      />
      <ProductionProvider productionId={productionId}>
        <ProductionNavigator productionId={productionId} />
      </ProductionProvider>
    </SafeAreaView>
  );
}
