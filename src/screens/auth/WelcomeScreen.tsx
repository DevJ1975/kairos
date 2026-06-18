import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackScreenProps } from '@react-navigation/stack';
import { colors } from '../../constants/colors';
import { KairosButton } from '../../components/ui/KairosButton';
import { AuthStackParamList } from '../../navigation/types';

type Props = StackScreenProps<AuthStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flex: 1, paddingHorizontal: 28, justifyContent: 'space-between' }}>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <Text style={{ color: colors.amber.primary, fontSize: 14, fontWeight: '700', letterSpacing: 3 }}>
            KAIROS
          </Text>
          <Text style={{ color: colors.text.primary, fontSize: 36, fontWeight: '800', marginTop: 12 }}>
            The decisive moment, managed.
          </Text>
          <Text style={{ color: colors.text.secondary, fontSize: 16, marginTop: 16, lineHeight: 24 }}>
            Production management for documentary and corporate video producers — pre-production,
            on-set, and delivery in one place.
          </Text>
        </View>

        <View style={{ gap: 12, paddingBottom: 24 }}>
          <KairosButton title="Create account" onPress={() => navigation.navigate('SignUp')} />
          <KairosButton
            title="Sign in"
            variant="secondary"
            onPress={() => navigation.navigate('SignIn')}
          />
          <Text style={{ color: colors.text.tertiary, fontSize: 12, textAlign: 'center', marginTop: 8 }}>
            Trainovate Technologies LLC · Las Vegas, NV
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
