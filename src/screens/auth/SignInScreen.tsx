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

type Props = StackScreenProps<AuthStackParamList, 'SignIn'>;

export function SignInScreen({ navigation }: Props) {
  const { signIn, signInWithGoogle } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSignIn = async () => {
    setError(null);
    setBusy(true);
    try {
      await signIn(email.trim(), password);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Sign in failed.');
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
      <KairosPhaseHeader title="Sign in" onBack={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{ padding: 24, gap: 16 }}
        keyboardShouldPersistTaps="handled"
      >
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
          placeholder="••••••••"
        />
        {error ? <Text style={{ color: colors.status.error, fontSize: 13 }}>{error}</Text> : null}

        <KairosButton title="Sign in" onPress={handleSignIn} loading={busy} />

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
        <KairosButton
          title="Continue with phone"
          variant="ghost"
          icon="call-outline"
          onPress={() => navigation.navigate('PhoneAuth')}
          disabled={busy}
        />

        <Pressable onPress={() => navigation.navigate('SignUp')} style={{ alignSelf: 'center', marginTop: 8 }}>
          <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
            No account? <Text style={{ color: colors.amber.primary, fontWeight: '700' }}>Create one</Text>
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
