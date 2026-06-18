import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosDaySelector } from '../../components/ui/KairosDaySelector';
import { KairosEmptyState } from '../../components/ui/KairosEmptyState';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { SubjectCard } from '../../components/subjects/SubjectCard';
import { useSubjects } from '../../hooks/useSubjects';
import { useProductionContext } from '../../context/ProductionContext';
import { OnSetStackParamList } from '../../navigation/types';

type Props = StackScreenProps<OnSetStackParamList, 'SubjectCards'>;

export function SubjectCardsScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const { selectedDay, setSelectedDay } = useProductionContext();
  const { subjects, loading, flexSubjects } = useSubjects(productionId);

  const today = subjects.filter((s) => s.day === selectedDay);
  const list = [...today, ...flexSubjects];

  if (loading) return <LoadingScreen message="Loading subjects…" />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader title="Subject Cards" onBack={() => navigation.goBack()} />
      <View style={{ padding: 16, paddingBottom: 8 }}>
        <KairosDaySelector selectedDay={selectedDay} onSelect={setSelectedDay} />
      </View>
      {list.length === 0 ? (
        <KairosEmptyState
          icon="id-card-outline"
          title={`No subjects on Day ${selectedDay}`}
          message="Assign subjects to this day in the roster to see their cards here."
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
          {flexSubjects.length > 0 && today.length > 0 ? (
            <Text style={{ color: colors.text.secondary, fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 }}>
              Day {selectedDay}
            </Text>
          ) : null}
          {today.map((s) => (
            <SubjectCard key={s.id} subject={s} />
          ))}
          {flexSubjects.length > 0 ? (
            <Text style={{ color: colors.text.secondary, fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginTop: 4 }}>
              Flex / TBD
            </Text>
          ) : null}
          {flexSubjects.map((s) => (
            <SubjectCard key={s.id} subject={s} />
          ))}
        </ScrollView>
      )}
    </View>
  );
}
