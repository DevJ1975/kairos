import React from 'react';
import { View, Text, ScrollView, Pressable, Linking } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosCard } from '../../components/ui/KairosCard';
import { KairosEmptyState } from '../../components/ui/KairosEmptyState';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { useSubjects } from '../../hooks/useSubjects';
import { PreProductionStackParamList } from '../../navigation/types';

type Props = StackScreenProps<PreProductionStackParamList, 'ContactDirectory'>;

export function ContactDirectoryScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const { subjects, loading } = useSubjects(productionId);
  const contacts = subjects.filter((s) => s.phone || s.email);

  if (loading) return <LoadingScreen message="Loading contacts…" />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader title="Contact Directory" onBack={() => navigation.goBack()} />
      {contacts.length === 0 ? (
        <KairosEmptyState
          icon="call-outline"
          title="No contacts yet"
          message="Subjects with a phone number or email will appear here for quick access."
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
          {contacts.map((s) => (
            <KairosCard key={s.id}>
              <Text style={{ color: colors.text.primary, fontSize: 16, fontWeight: '700' }}>{s.name}</Text>
              <Text style={{ color: colors.text.secondary, fontSize: 13, marginTop: 2 }}>
                {s.role}
                {s.organization ? ` · ${s.organization}` : ''}
              </Text>
              <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
                {s.phone ? (
                  <Pressable
                    onPress={() => Linking.openURL(`tel:${s.phone}`)}
                    style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.surface2, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 }}
                  >
                    <Ionicons name="call" size={15} color={colors.amber.primary} />
                    <Text style={{ color: colors.text.primary, fontSize: 13 }}>{s.phone}</Text>
                  </Pressable>
                ) : null}
                {s.email ? (
                  <Pressable
                    onPress={() => Linking.openURL(`mailto:${s.email}`)}
                    style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.surface2, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 }}
                  >
                    <Ionicons name="mail" size={15} color={colors.teal} />
                    <Text style={{ color: colors.text.primary, fontSize: 13 }}>{s.email}</Text>
                  </Pressable>
                ) : null}
              </View>
            </KairosCard>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
