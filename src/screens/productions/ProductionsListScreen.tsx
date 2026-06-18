import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StackScreenProps } from '@react-navigation/stack';
import { colors } from '../../constants/colors';
import { KairosCard } from '../../components/ui/KairosCard';
import { KairosStatusBadge, BadgeTone } from '../../components/ui/KairosStatusBadge';
import { KairosEmptyState } from '../../components/ui/KairosEmptyState';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { useProductions } from '../../hooks/useProductions';
import { useUser } from '../../hooks/useUser';
import { PLAN_LIMITS } from '../../types/user';
import { ProductionStatus, Production } from '../../types/production';
import { MainStackParamList } from '../../navigation/types';

type Props = StackScreenProps<MainStackParamList, 'ProductionsList'>;

const STATUS_TONE: Record<ProductionStatus, BadgeTone> = {
  'pre-production': 'info',
  active: 'amber',
  'post-production': 'warning',
  completed: 'success',
  archived: 'neutral',
};

const STATUS_LABEL: Record<ProductionStatus, string> = {
  'pre-production': 'Pre-Production',
  active: 'Active',
  'post-production': 'Post',
  completed: 'Completed',
  archived: 'Archived',
};

export function ProductionsListScreen({ navigation }: Props) {
  const { productions, loading, activeCount } = useProductions();
  const { plan } = useUser();

  const limit = PLAN_LIMITS[plan].maxActiveProductions;
  const limitLabel = Number.isFinite(limit) ? `${activeCount}/${limit} active` : `${activeCount} active`;

  if (loading) return <LoadingScreen message="Loading productions…" />;

  const renderItem = ({ item }: { item: Production }) => (
    <KairosCard
      onPress={() => navigation.navigate('ProductionDetail', { productionId: item.id })}
      style={{ marginBottom: 12 }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.text.primary, fontSize: 17, fontWeight: '700' }}>
            {item.title}
          </Text>
          <Text style={{ color: colors.text.secondary, fontSize: 13, marginTop: 2 }}>
            {item.client}
          </Text>
        </View>
        <KairosStatusBadge label={STATUS_LABEL[item.status]} tone={STATUS_TONE[item.status]} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name="film-outline" size={14} color={colors.text.tertiary} />
          <Text style={{ color: colors.text.tertiary, fontSize: 12, textTransform: 'capitalize' }}>
            {item.type}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name="calendar-outline" size={14} color={colors.text.tertiary} />
          <Text style={{ color: colors.text.tertiary, fontSize: 12 }}>
            {item.shootDays} shoot day{item.shootDays === 1 ? '' : 's'}
          </Text>
        </View>
      </View>
    </KairosCard>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 20,
          paddingVertical: 16,
        }}
      >
        <View>
          <Text style={{ color: colors.amber.primary, fontSize: 12, fontWeight: '700', letterSpacing: 2 }}>
            KAIROS
          </Text>
          <Text style={{ color: colors.text.primary, fontSize: 28, fontWeight: '800' }}>
            Productions
          </Text>
          <Text style={{ color: colors.text.tertiary, fontSize: 12, marginTop: 2 }}>{limitLabel}</Text>
        </View>
        <Pressable onPress={() => navigation.navigate('Settings')} hitSlop={10}>
          <Ionicons name="settings-outline" size={24} color={colors.text.secondary} />
        </Pressable>
      </View>

      {productions.length === 0 ? (
        <KairosEmptyState
          icon="film-outline"
          title="No productions yet"
          message="Create your first production to start planning subjects, schedule, and deliverables."
          actionLabel="New production"
          onAction={() => navigation.navigate('NewProduction')}
        />
      ) : (
        <FlatList
          data={productions}
          keyExtractor={(p) => p.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
        />
      )}

      <Pressable
        onPress={() => navigation.navigate('NewProduction')}
        style={{
          position: 'absolute',
          right: 20,
          bottom: 32,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: colors.amber.primary,
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: '#000',
          shadowOpacity: 0.4,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 4 },
          elevation: 6,
        }}
      >
        <Ionicons name="add" size={30} color="#0A0A0A" />
      </Pressable>
    </SafeAreaView>
  );
}
