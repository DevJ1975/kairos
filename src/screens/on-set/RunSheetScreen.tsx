import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, FlatList } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { format } from 'date-fns';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosDaySelector } from '../../components/ui/KairosDaySelector';
import { KairosEmptyState } from '../../components/ui/KairosEmptyState';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { RunSheetRow, RowState } from '../../components/schedule/RunSheetRow';
import { useSchedule } from '../../hooks/useSchedule';
import { useSubjects } from '../../hooks/useSubjects';
import { useProductionContext } from '../../context/ProductionContext';
import { ScheduleActivity } from '../../types/schedule';
import { OnSetStackParamList } from '../../navigation/types';

type Props = StackScreenProps<OnSetStackParamList, 'RunSheet'>;

// Approximate run-sheet row height (content + gap), used for auto-scroll offset.
const ESTIMATED_ROW_HEIGHT = 96;

export function RunSheetScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const { selectedDay, setSelectedDay } = useProductionContext();
  const { activities, loading } = useSchedule(productionId);
  const { subjects } = useSubjects(productionId);

  const [now, setNow] = useState(() => format(new Date(), 'HH:mm'));
  const listRef = useRef<FlatList<ScheduleActivity>>(null);

  // Re-evaluate the active row every minute.
  useEffect(() => {
    const id = setInterval(() => setNow(format(new Date(), 'HH:mm')), 60_000);
    return () => clearInterval(id);
  }, []);

  const dayActivities = useMemo(
    () => activities.filter((a) => a.day === selectedDay),
    [activities, selectedDay],
  );

  const getRowState = (activity: ScheduleActivity): RowState => {
    if (activity.status === 'completed') return 'completed';
    if (activity.status === 'skipped') return 'skipped';
    if (now >= activity.startTime && now < activity.endTime) return 'active';
    return 'upcoming';
  };

  const activeIndex = useMemo(() => {
    const idx = dayActivities.findIndex((a) => getRowState(a) === 'active');
    if (idx >= 0) return idx;
    // Otherwise the next not-yet-started activity.
    return dayActivities.findIndex(
      (a) => a.status !== 'completed' && a.status !== 'skipped' && now < a.endTime,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dayActivities, now]);

  // Auto-scroll to the active/next row when it changes. We use scrollToOffset
  // with an estimated row height (rows have no fixed layout, so scrollToIndex is
  // unreliable) to bring the active row near the top with a little context above.
  useEffect(() => {
    if (activeIndex < 0 || dayActivities.length === 0) return;
    const t = setTimeout(() => {
      listRef.current?.scrollToOffset({
        offset: Math.max(0, activeIndex * ESTIMATED_ROW_HEIGHT - 80),
        animated: true,
      });
    }, 300);
    return () => clearTimeout(t);
  }, [activeIndex, dayActivities.length]);

  const subjectName = (id?: string) => subjects.find((s) => s.id === id)?.name;

  if (loading) return <LoadingScreen message="Loading run sheet…" />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader title="Run Sheet" subtitle={`Now ${now}`} onBack={() => navigation.goBack()} />
      <View style={{ padding: 16, paddingBottom: 8 }}>
        <KairosDaySelector selectedDay={selectedDay} onSelect={setSelectedDay} />
      </View>

      {dayActivities.length === 0 ? (
        <KairosEmptyState
          icon="list-outline"
          title={`No run sheet for Day ${selectedDay}`}
          message="Build the schedule in Pre-Production to see it here live during the shoot."
        />
      ) : (
        <FlatList
          ref={listRef}
          data={dayActivities}
          keyExtractor={(a) => a.id}
          renderItem={({ item }) => (
            <RunSheetRow
              activity={item}
              state={getRowState(item)}
              subjectName={subjectName(item.subjectId)}
              onPress={() => navigation.navigate('ActivityDetail', { productionId, activityId: item.id })}
            />
          )}
          contentContainerStyle={{ padding: 16, gap: 10, paddingBottom: 80 }}
        />
      )}
    </View>
  );
}
