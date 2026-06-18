import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackScreenProps } from '@react-navigation/stack';
import { Timestamp } from 'firebase/firestore';
import { addDays, isValid, parseISO } from 'date-fns';
import { colors } from '../../constants/colors';
import { KairosInput } from '../../components/ui/KairosInput';
import { KairosButton } from '../../components/ui/KairosButton';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { useProductions } from '../../hooks/useProductions';
import { useUser } from '../../hooks/useUser';
import { PLAN_LIMITS, PLAN_LABELS } from '../../types/user';
import { ProductionType } from '../../types/production';
import { MainStackParamList } from '../../navigation/types';

type Props = StackScreenProps<MainStackParamList, 'NewProduction'>;

const TYPES: { key: ProductionType; label: string }[] = [
  { key: 'documentary', label: 'Documentary' },
  { key: 'corporate', label: 'Corporate' },
  { key: 'narrative', label: 'Narrative' },
  { key: 'event', label: 'Event' },
];

export function NewProductionScreen({ navigation }: Props) {
  const { createProduction, activeCount } = useProductions();
  const { plan } = useUser();

  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [type, setType] = useState<ProductionType>('documentary');
  const [startDate, setStartDate] = useState('');
  const [shootDays, setShootDays] = useState<1 | 2>(1);
  const [location, setLocation] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const limit = PLAN_LIMITS[plan].maxActiveProductions;
  const atLimit = Number.isFinite(limit) && activeCount >= limit;

  const handleCreate = async () => {
    setError(null);
    if (!title.trim() || !client.trim()) {
      setError('Title and client are required.');
      return;
    }
    if (atLimit) {
      setError(
        `Your ${PLAN_LABELS[plan]} plan allows ${limit} active productions. Upgrade to add more.`,
      );
      return;
    }
    const start = startDate.trim() ? parseISO(startDate.trim()) : new Date();
    if (!isValid(start)) {
      setError('Start date must be in YYYY-MM-DD format.');
      return;
    }
    const end = addDays(start, shootDays - 1);

    setBusy(true);
    try {
      const id = await createProduction({
        ownerId: '', // set inside the hook from the authed uid
        title: title.trim(),
        client: client.trim(),
        type,
        status: 'pre-production',
        shootDates: { start: Timestamp.fromDate(start), end: Timestamp.fromDate(end) },
        location: location.trim() || undefined,
        shootDays,
        collaborators: [],
      });
      navigation.replace('ProductionDetail', { productionId: id });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not create production.');
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <KairosPhaseHeader title="New production" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 24, gap: 18 }} keyboardShouldPersistTaps="handled">
        <KairosInput label="Title" value={title} onChangeText={setTitle} placeholder="Project name" />
        <KairosInput label="Client" value={client} onChangeText={setClient} placeholder="Client / org" />

        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Type
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {TYPES.map((t) => {
              const active = t.key === type;
              return (
                <Pressable
                  key={t.key}
                  onPress={() => setType(t.key)}
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 9,
                    borderRadius: 9,
                    borderWidth: 1,
                    borderColor: active ? colors.amber.primary : colors.border,
                    backgroundColor: active ? '#1A1200' : colors.surface2,
                  }}
                >
                  <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontWeight: '600', fontSize: 13 }}>
                    {t.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <KairosInput
          label="Start date"
          value={startDate}
          onChangeText={setStartDate}
          placeholder="YYYY-MM-DD (defaults to today)"
          autoCapitalize="none"
        />

        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Shoot days
          </Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {([1, 2] as const).map((d) => {
              const active = d === shootDays;
              return (
                <Pressable
                  key={d}
                  onPress={() => setShootDays(d)}
                  style={{
                    flex: 1,
                    paddingVertical: 12,
                    borderRadius: 9,
                    borderWidth: 1,
                    alignItems: 'center',
                    borderColor: active ? colors.amber.primary : colors.border,
                    backgroundColor: active ? '#1A1200' : colors.surface2,
                  }}
                >
                  <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontWeight: '700' }}>
                    {d} day{d === 1 ? '' : 's'}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <KairosInput label="Location" value={location} onChangeText={setLocation} placeholder="City / venue (optional)" />

        {error ? <Text style={{ color: colors.status.error, fontSize: 13 }}>{error}</Text> : null}

        <KairosButton title="Create production" onPress={handleCreate} loading={busy} />
      </ScrollView>
    </SafeAreaView>
  );
}
