import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackScreenProps } from '@react-navigation/stack';
import { colors } from '../../constants/colors';
import { KairosCard } from '../../components/ui/KairosCard';
import { KairosButton } from '../../components/ui/KairosButton';
import { KairosStatusBadge } from '../../components/ui/KairosStatusBadge';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { useAuth } from '../../hooks/useAuth';
import { useUser } from '../../hooks/useUser';
import { PLAN_LABELS } from '../../types/user';
import { MainStackParamList } from '../../navigation/types';

type Props = StackScreenProps<MainStackParamList, 'Settings'>;

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 }}>
      <Text style={{ color: colors.text.secondary, fontSize: 14 }}>{label}</Text>
      <Text style={{ color: colors.text.primary, fontSize: 14, fontWeight: '600' }}>{value}</Text>
    </View>
  );
}

export function SettingsScreen({ navigation }: Props) {
  const { user, signOut } = useAuth();
  const { plan } = useUser();
  const [busy, setBusy] = useState(false);

  const handleSignOut = async () => {
    setBusy(true);
    try {
      await signOut();
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <KairosPhaseHeader title="Settings" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
        <KairosCard>
          <Text style={{ color: colors.text.tertiary, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
            Account
          </Text>
          <Row label="Email" value={user?.email ?? '—'} />
          <Row label="Name" value={user?.displayName || '—'} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 }}>
            <Text style={{ color: colors.text.secondary, fontSize: 14 }}>Plan</Text>
            <KairosStatusBadge label={PLAN_LABELS[plan]} tone={plan === 'free' ? 'neutral' : 'amber'} />
          </View>
        </KairosCard>

        <KairosCard>
          <Text style={{ color: colors.text.tertiary, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
            About
          </Text>
          <Row label="App" value="Kairos 1.0.0" />
          <Row label="Company" value="Trainovate Technologies" />
        </KairosCard>

        <KairosButton title="Sign out" variant="danger" icon="log-out-outline" onPress={handleSignOut} loading={busy} />
      </ScrollView>
    </SafeAreaView>
  );
}
