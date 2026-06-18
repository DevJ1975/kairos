import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosCheckItem } from '../../components/ui/KairosCheckItem';
import { KairosProgressBar } from '../../components/ui/KairosProgressBar';
import { KairosCard } from '../../components/ui/KairosCard';
import { OnSetStackParamList } from '../../navigation/types';

type Props = StackScreenProps<OnSetStackParamList, 'CrewInduction'>;

// Standard on-set safety induction points. Acknowledgement is persisted locally
// per production so the briefing state survives app backgrounding.
const SAFETY_ITEMS: { id: string; label: string }[] = [
  { id: 'emergency', label: 'Emergency exits and assembly point identified' },
  { id: 'firstaid', label: 'First-aid kit location and nearest hospital known' },
  { id: 'hazards', label: 'Site-specific hazards reviewed with all crew' },
  { id: 'ppe', label: 'Required PPE issued and worn (hi-vis, hard hats, etc.)' },
  { id: 'cables', label: 'Cable runs taped/matted; trip hazards mitigated' },
  { id: 'electrical', label: 'Power sources and load limits confirmed' },
  { id: 'permissions', label: 'Filming permissions and restricted areas confirmed' },
  { id: 'contacts', label: 'On-site safety contact and producer numbers shared' },
];

const storageKey = (productionId: string) => `kairos:induction:${productionId}`;

export function CrewInductionScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(storageKey(productionId)).then((raw) => {
      if (active && raw) {
        try {
          setChecked(JSON.parse(raw) as Record<string, boolean>);
        } catch {
          /* ignore malformed cache */
        }
      }
    });
    return () => {
      active = false;
    };
  }, [productionId]);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      AsyncStorage.setItem(storageKey(productionId), JSON.stringify(next)).catch(() => undefined);
      return next;
    });
  };

  const doneCount = SAFETY_ITEMS.filter((i) => checked[i.id]).length;
  const allDone = doneCount === SAFETY_ITEMS.length;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader title="Crew Induction" subtitle="Safety briefing" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <KairosCard amber={allDone}>
          <Text style={{ color: colors.text.primary, fontSize: 15, fontWeight: '700' }}>
            {allDone ? 'Induction complete' : 'Brief the crew before rolling'}
          </Text>
          <View style={{ marginTop: 10 }}>
            <KairosProgressBar
              value={doneCount}
              total={SAFETY_ITEMS.length}
              color={allDone ? colors.status.success : colors.amber.primary}
            />
          </View>
        </KairosCard>

        <View style={{ gap: 10 }}>
          {SAFETY_ITEMS.map((item) => (
            <KairosCheckItem
              key={item.id}
              label={item.label}
              checked={!!checked[item.id]}
              onToggle={() => toggle(item.id)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
