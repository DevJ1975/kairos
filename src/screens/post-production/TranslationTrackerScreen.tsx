import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosButton } from '../../components/ui/KairosButton';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { useDeliverables } from '../../hooks/useDeliverables';
import {
  DeliverableLanguage,
  TranslationType,
  LmsFormat,
  Deliverable,
} from '../../types/deliverable';
import { PostProductionStackParamList } from '../../navigation/types';

type Props = StackScreenProps<PostProductionStackParamList, 'TranslationTracker'>;

const LANGUAGES: DeliverableLanguage[] = ['english', 'spanish', 'bilingual'];
const TRANSLATIONS: TranslationType[] = ['dubbing', 'subtitles'];
const LMS: { value: LmsFormat; label: string }[] = [
  { value: 'scorm12', label: 'SCORM 1.2' },
  { value: 'scorm2004', label: 'SCORM 2004' },
  { value: 'xapi', label: 'xAPI' },
];

function Chips<T extends string>({
  options,
  value,
  onSelect,
  labelOf,
}: {
  options: T[];
  value: T | null;
  onSelect: (v: T) => void;
  labelOf?: (v: T) => string;
}) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {options.map((o) => {
        const active = o === value;
        return (
          <Pressable
            key={o}
            onPress={() => onSelect(o)}
            style={{ paddingHorizontal: 14, paddingVertical: 9, borderRadius: 9, borderWidth: 1, borderColor: active ? colors.amber.primary : colors.border, backgroundColor: active ? '#1A1200' : colors.surface2 }}
          >
            <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontWeight: '600', fontSize: 13, textTransform: 'capitalize' }}>
              {labelOf ? labelOf(o) : o}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function TranslationTrackerScreen({ route, navigation }: Props) {
  const { productionId, deliverableId } = route.params;
  const { deliverables, loading, updateDeliverable } = useDeliverables(productionId);
  const deliverable = deliverables.find((d) => d.id === deliverableId);

  const [language, setLanguage] = useState<DeliverableLanguage>(deliverable?.language ?? 'english');
  const [translationType, setTranslationType] = useState<TranslationType | null>(
    deliverable?.translationType ?? null,
  );
  const [lmsFormat, setLmsFormat] = useState<LmsFormat | null>(deliverable?.lmsFormat ?? null);
  const [busy, setBusy] = useState(false);

  if (loading && !deliverable) return <LoadingScreen />;
  if (!deliverable) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <KairosPhaseHeader title="Translation" onBack={() => navigation.goBack()} />
        <Text style={{ color: colors.text.secondary, padding: 24 }}>This deliverable was removed.</Text>
      </View>
    );
  }

  const save = async () => {
    setBusy(true);
    try {
      const updates: Partial<Deliverable> = {
        language,
        ...(translationType ? { translationType } : {}),
        ...(lmsFormat ? { lmsFormat } : {}),
      };
      await updateDeliverable(deliverableId, updates);
      navigation.goBack();
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader title="Translation & LMS" subtitle={deliverable.title} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 22 }}>
        <View style={{ gap: 10 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 }}>Language</Text>
          <Chips options={LANGUAGES} value={language} onSelect={setLanguage} />
        </View>

        <View style={{ gap: 10 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 }}>Translation method</Text>
          <Chips options={TRANSLATIONS} value={translationType} onSelect={setTranslationType} />
        </View>

        <View style={{ gap: 10 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 }}>LMS format (eLearning)</Text>
          <Chips options={LMS.map((l) => l.value)} value={lmsFormat} onSelect={setLmsFormat} labelOf={(v) => LMS.find((l) => l.value === v)?.label ?? v} />
        </View>

        <KairosButton title="Save" onPress={save} loading={busy} />
      </ScrollView>
    </View>
  );
}
