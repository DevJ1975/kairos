import React from 'react';
import { NavigationContainer, DefaultTheme, Theme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../hooks/useAuth';
import { AuthStack } from './AuthStack';
import { MainNavigator } from './MainNavigator';
import { LoadingScreen } from '../components/shared/LoadingScreen';
import { colors } from '../constants/colors';
import { RootStackParamList } from './types';

const Stack = createStackNavigator<RootStackParamList>();

const navTheme: Theme = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.background,
    text: colors.text.primary,
    border: colors.border,
    primary: colors.amber.primary,
    notification: colors.amber.primary,
  },
};

export function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) return <LoadingScreen message="Loading Kairos…" />;

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Screen name="Main" component={MainNavigator} />
        ) : (
          <Stack.Screen name="Auth" component={AuthStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
