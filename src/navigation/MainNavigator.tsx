import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { MainStackParamList } from './types';
import { ProductionsListScreen } from '../screens/productions/ProductionsListScreen';
import { NewProductionScreen } from '../screens/productions/NewProductionScreen';
import { ProductionDashboardScreen } from '../screens/productions/ProductionDashboardScreen';
import { SettingsScreen } from '../screens/productions/SettingsScreen';

const Stack = createStackNavigator<MainStackParamList>();

export function MainNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProductionsList" component={ProductionsListScreen} />
      <Stack.Screen name="ProductionDetail" component={ProductionDashboardScreen} />
      <Stack.Screen
        name="NewProduction"
        component={NewProductionScreen}
        options={{ presentation: 'modal' }}
      />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}
