import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackScreenProps } from '@react-navigation/stack';
import { colors } from '../../constants/colors';
import { KairosInput } from '../../components/ui/KairosInput';
import { KairosButton } from '../../components/ui/KairosButton';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { useAuth } from '../../hooks/useAuth';
import { AuthStackParamList } from '../../navigation/types';

type Props = StackScreenProps<AuthStackParamList, 'SignUp'>;

export function SignUpScreen({ navigation }: Props) {
  const { signUp, signInWithGoogle } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSignUp = async () => {
    setError(null);
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setBusy(true);
    try {
      await signUp(email.trim(), password, name.trim() || undefined);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Sign up failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setError(null);
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Google sign-in failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <KairosPhaseHeader title="Create account" onBack={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{ padding: 24, gap: 16 }}
        keyboardShouldPersistTaps="handled"
      >
        <KairosInput label="Name" value={name} onChangeText={setName} placeholder="Your name" />
        <KairosInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          autoComplete="email"
          placeholder="you@studio.com"
        />
        <KairosInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="At least 6 characters"
        />
        {error ? <Text style={{ color: colors.status.error, fontSize: 13 }}>{error}</Text> : null}

        <KairosButton title="Create account" onPress={handleSignUp} loading={busy} />

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 4 }}>
          <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
          <Text style={{ color: colors.text.tertiary, fontSize: 12 }}>OR</Text>
          <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
        </View>

        <KairosButton
          title="Continue with Google"
          variant="secondary"
          icon="logo-google"
          onPress={handleGoogle}
          disabled={busy}
        />

        <Pressable onPress={() => navigation.navigate('SignIn')} style={{ alignSelf: 'center', marginTop: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
            Already have an account?{' '}
            <Text style={{ color: colors.amber.primary, fontWeight: '700' }}>Sign in</Text>
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
