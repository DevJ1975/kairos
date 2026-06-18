import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosModal } from '../../components/ui/KairosModal';
import { KairosInput } from '../../components/ui/KairosInput';
import { KairosButton } from '../../components/ui/KairosButton';
import { KairosProgressBar } from '../../components/ui/KairosProgressBar';
import { KairosEmptyState } from '../../components/ui/KairosEmptyState';
import { KairosStatusBadge, BadgeTone } from '../../components/ui/KairosStatusBadge';
import { KairosCard } from '../../components/ui/KairosCard';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { useShotList } from '../../hooks/useShotList';
import { ShotCategory, ShotPriority, ShotStatus, ShotListItem } from '../../types/shotlist';
import { PreProductionStackParamList } from '../../navigation/types';

type Props = StackScreenProps<PreProductionStackParamList, 'ShotList'>;

const PRIORITY_TONE: Record<ShotPriority, BadgeTone> = { high: 'error', medium: 'warning', low: 'neutral' };
const STATUS_TONE: Record<ShotStatus, BadgeTone> = {
  pending: 'neutral',
  captured: 'success',
  skipped: 'neutral',
  flagged: 'warning',
};

export function ShotListScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const { shots, loading, createShot, setStatus, onsiteShots, stockShots, capturedCount } =
    useShotList(productionId);

  const [modalOpen, setModalOpen] = useState(false);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ShotCategory>('onsite');
  const [priority, setPriority] = useState<ShotPriority>('medium');
  const [location, setLocation] = useState('');
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setDescription('');
    setCategory('onsite');
    setPriority('medium');
    setLocation('');
  };

  const handleSave = async () => {
    if (!description.trim()) return;
    setSaving(true);
    try {
      await createShot({
        description: description.trim(),
        category,
        priority,
        location: location.trim() || undefined,
        status: 'pending',
        sortOrder: shots.length,
      });
      resetForm();
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const cycleStatus = (shot: ShotListItem) => {
    const next: Record<ShotStatus, ShotStatus> = {
      pending: 'captured',
      captured: 'flagged',
      flagged: 'skipped',
      skipped: 'pending',
    };
    setStatus(shot.id, next[shot.status]);
  };

  if (loading) return <LoadingScreen message="Loading shot list…" />;

  const renderShot = (shot: ShotListItem) => (
    <KairosCard key={shot.id} onPress={() => cycleStatus(shot)} style={{ opacity: shot.status === 'skipped' ? 0.55 : 1 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
        <Text style={{ color: colors.text.primary, fontSize: 15, fontWeight: '600', flex: 1 }}>
          {shot.description}
        </Text>
        <KairosStatusBadge label={shot.status} tone={STATUS_TONE[shot.status]} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8 }}>
        <KairosStatusBadge label={`${shot.priority} priority`} tone={PRIORITY_TONE[shot.priority]} />
        {shot.location ? (
          <Text style={{ color: colors.text.tertiary, fontSize: 12 }}>{shot.location}</Text>
        ) : null}
      </View>
    </KairosCard>
  );

  const renderGroup = (label: string, list: ShotListItem[]) =>
    list.length === 0 ? null : (
      <View key={label} style={{ gap: 10 }}>
        <Text style={{ color: colors.text.secondary, fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 }}>
          {label}
        </Text>
        {list.map(renderShot)}
      </View>
    );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader
        title="Shot List"
        onBack={() => navigation.goBack()}
        right={
          <Pressable onPress={() => setModalOpen(true)} hitSlop={10}>
            <Ionicons name="add" size={26} color={colors.amber.primary} />
          </Pressable>
        }
      />

      {shots.length === 0 ? (
        <KairosEmptyState
          icon="videocam-outline"
          title="No shots planned"
          message="List the on-site and stock shots you need to capture. Tap a shot to cycle its status."
          actionLabel="Add shot"
          onAction={() => setModalOpen(true)}
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 18 }}>
          <KairosProgressBar label="Captured" value={capturedCount} total={shots.length} color={colors.status.success} />
          {renderGroup('On-site', onsiteShots)}
          {renderGroup('Stock', stockShots)}
        </ScrollView>
      )}

      <KairosModal visible={modalOpen} onClose={() => setModalOpen(false)} title="Add shot">
        <KairosInput label="Description" value={description} onChangeText={setDescription} placeholder="e.g. Wide establishing of the plant floor" />

        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase' }}>Category</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {(['onsite', 'stock'] as ShotCategory[]).map((c) => {
              const active = c === category;
              return (
                <Pressable key={c} onPress={() => setCategory(c)} style={{ flex: 1, paddingVertical: 10, borderRadius: 9, alignItems: 'center', borderWidth: 1, borderColor: active ? colors.amber.primary : colors.border, backgroundColor: active ? '#1A1200' : colors.surface2 }}>
                  <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontWeight: '700', textTransform: 'capitalize' }}>{c}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase' }}>Priority</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {(['high', 'medium', 'low'] as ShotPriority[]).map((p) => {
              const active = p === priority;
              return (
                <Pressable key={p} onPress={() => setPriority(p)} style={{ flex: 1, paddingVertical: 10, borderRadius: 9, alignItems: 'center', borderWidth: 1, borderColor: active ? colors.amber.primary : colors.border, backgroundColor: active ? '#1A1200' : colors.surface2 }}>
                  <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontWeight: '700', textTransform: 'capitalize' }}>{p}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <KairosInput label="Location" value={location} onChangeText={setLocation} placeholder="Optional" />
        <KairosButton title="Add shot" onPress={handleSave} loading={saving} />
      </KairosModal>
    </View>
  );
}
