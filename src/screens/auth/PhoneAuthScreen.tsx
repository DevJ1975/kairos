import React, { useRef, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FirebaseRecaptchaVerifierModal } from 'expo-firebase-recaptcha';
import Constants from 'expo-constants';
import { StackScreenProps } from '@react-navigation/stack';
import { colors } from '../../constants/colors';
import { KairosInput } from '../../components/ui/KairosInput';
import { KairosButton } from '../../components/ui/KairosButton';
import { KairosPhaseHeader } from '../../components/ui/KairosPhaseHeader';
import { useAuth } from '../../hooks/useAuth';
import { AuthStackParamList } from '../../navigation/types';

type Props = StackScreenProps<AuthStackParamList, 'PhoneAuth'>;

const extra = Constants.expoConfig?.extra ?? {};
const firebaseConfig = {
  apiKey: extra.firebaseApiKey as string,
  authDomain: extra.firebaseAuthDomain as string,
  projectId: extra.firebaseProjectId as string,
  storageBucket: extra.firebaseStorageBucket as string,
  messagingSenderId: extra.firebaseMessagingSenderId as string,
  appId: extra.firebaseAppId as string,
};

export function PhoneAuthScreen({ navigation }: Props) {
  const recaptchaRef = useRef<FirebaseRecaptchaVerifierModal>(null);
  const { verifyPhone, confirmPhoneCode } = useAuth();
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [verificationId, setVerificationId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const sendCode = async () => {
    setError(null);
    if (!recaptchaRef.current) {
      setError('reCAPTCHA verifier is not ready yet.');
      return;
    }
    setBusy(true);
    try {
      const id = await verifyPhone(phone.trim(), recaptchaRef.current);
      setVerificationId(id);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not send the code.');
    } finally {
      setBusy(false);
    }
  };

  const confirm = async () => {
    setError(null);
    if (!verificationId) {
      setError('Request a code first.');
      return;
    }
    setBusy(true);
    try {
      await confirmPhoneCode(verificationId, code.trim());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid code.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <FirebaseRecaptchaVerifierModal
        ref={recaptchaRef}
        firebaseConfig={firebaseConfig}
        attemptInvisibleVerification
      />
      <KairosPhaseHeader title="Phone sign-in" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 24, gap: 16 }} keyboardShouldPersistTaps="handled">
        <Text style={{ color: colors.text.secondary, fontSize: 14, lineHeight: 20 }}>
          Enter your phone number with country code (e.g. +1 702 555 0142). We&apos;ll text you a
          verification code.
        </Text>

        <KairosInput
          label="Phone number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          placeholder="+1 702 555 0142"
          editable={!verificationId}
        />

        {!verificationId ? (
          <KairosButton title="Send code" onPress={sendCode} loading={busy} />
        ) : (
          <>
            <KairosInput
              label="Verification code"
              value={code}
              onChangeText={setCode}
              keyboardType="number-pad"
              placeholder="123456"
            />
            <KairosButton title="Verify & sign in" onPress={confirm} loading={busy} />
            <KairosButton
              title="Use a different number"
              variant="ghost"
              onPress={() => {
                setVerificationId(null);
                setCode('');
              }}
              disabled={busy}
            />
          </>
        )}

        {error ? <Text style={{ color: colors.status.error, fontSize: 13 }}>{error}</Text> : null}
      </ScrollView>
    </SafeAreaView>
  );
}
