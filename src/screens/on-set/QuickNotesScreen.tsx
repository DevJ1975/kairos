import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { colors } from '../../constants/colors';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { KairosCard } from '../../components/ui/KairosCard';
import { KairosTextArea } from '../../components/ui/KairosTextArea';
import { KairosButton } from '../../components/ui/KairosButton';
import { KairosEmptyState } from '../../components/ui/KairosEmptyState';
import { LoadingScreen } from '../../components/shared/LoadingScreen';
import { useNotes } from '../../hooks/useNotes';
import { useProductionContext } from '../../context/ProductionContext';
import { NoteCategory, NOTE_CATEGORY_LABELS, Note } from '../../types/note';
import { OnSetStackParamList } from '../../navigation/types';

type Props = StackScreenProps<OnSetStackParamList, 'QuickNotes'>;

const CATEGORIES = Object.keys(NOTE_CATEGORY_LABELS) as NoteCategory[];

export function QuickNotesScreen({ route, navigation }: Props) {
  const { productionId } = route.params;
  const { selectedDay } = useProductionContext();
  const { notes, loading, createNote, togglePin, deleteNote } = useNotes(productionId);

  const [text, setText] = useState('');
  const [category, setCategory] = useState<NoteCategory>('general');
  const [saving, setSaving] = useState(false);

  const handleAdd = async () => {
    if (!text.trim()) return;
    setSaving(true);
    try {
      await createNote({ text: text.trim(), category, day: selectedDay, pinned: false });
      setText('');
    } finally {
      setSaving(false);
    }
  };

  const renderNote = (note: Note) => (
    <KairosCard key={note.id} amber={note.pinned}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
        <Text style={{ color: colors.amber.primary, fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 }}>
          {NOTE_CATEGORY_LABELS[note.category]}
        </Text>
        <View style={{ flexDirection: 'row', gap: 14 }}>
          <Pressable onPress={() => togglePin(note)} hitSlop={8}>
            <Ionicons name={note.pinned ? 'pin' : 'pin-outline'} size={18} color={note.pinned ? colors.amber.primary : colors.text.tertiary} />
          </Pressable>
          <Pressable onPress={() => deleteNote(note.id)} hitSlop={8}>
            <Ionicons name="trash-outline" size={18} color={colors.text.tertiary} />
          </Pressable>
        </View>
      </View>
      <Text style={{ color: colors.text.primary, fontSize: 15, marginTop: 6, lineHeight: 21 }}>{note.text}</Text>
      {note.createdAt ? (
        <Text style={{ color: colors.text.tertiary, fontSize: 11, marginTop: 8 }}>
          {format(note.createdAt.toDate(), 'MMM d · HH:mm')}
          {note.day ? ` · Day ${note.day}` : ''}
        </Text>
      ) : null}
    </KairosCard>
  );

  if (loading) return <LoadingScreen message="Loading notes…" />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KairosPhaseHeader title="Quick Notes" onBack={() => navigation.goBack()} />
      <View style={{ padding: 16, gap: 10, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <KairosTextArea value={text} onChangeText={setText} placeholder="Capture a note…" minHeight={64} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {CATEGORIES.map((c) => {
            const active = c === category;
            return (
              <Pressable
                key={c}
                onPress={() => setCategory(c)}
                style={{ paddingHorizontal: 12, paddingVertical: 7, borderRadius: 8, borderWidth: 1, borderColor: active ? colors.amber.primary : colors.border, backgroundColor: active ? '#1A1200' : colors.surface2 }}
              >
                <Text style={{ color: active ? colors.amber.primary : colors.text.secondary, fontSize: 12, fontWeight: '600' }}>
                  {NOTE_CATEGORY_LABELS[c]}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <KairosButton title="Add note" onPress={handleAdd} loading={saving} />
      </View>

      {notes.length === 0 ? (
        <KairosEmptyState icon="create-outline" title="No notes yet" message="Capture continuity, technical, or follow-up notes as you shoot." />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>{notes.map(renderNote)}</ScrollView>
      )}
    </View>
  );
}
