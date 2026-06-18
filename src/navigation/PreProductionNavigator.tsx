import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { PreProductionStackParamList } from './types';
import { PreProductionHomeScreen } from '../screens/pre-production/PreProductionHomeScreen';
import { SubjectRosterScreen } from '../screens/pre-production/SubjectRosterScreen';
import { SubjectDetailScreen } from '../screens/pre-production/SubjectDetailScreen';
import { ScheduleBuilderScreen } from '../screens/pre-production/ScheduleBuilderScreen';
import { ShotListScreen } from '../screens/pre-production/ShotListScreen';
import { ChecklistScreen } from '../screens/pre-production/ChecklistScreen';
import { ContactDirectoryScreen } from '../screens/pre-production/ContactDirectoryScreen';

const Stack = createStackNavigator<PreProductionStackParamList>();

export function PreProductionNavigator({ productionId }: { productionId: string }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="PreProductionHome"
        component={PreProductionHomeScreen}
        initialParams={{ productionId }}
      />
      <Stack.Screen name="SubjectRoster" component={SubjectRosterScreen} />
      <Stack.Screen name="SubjectDetail" component={SubjectDetailScreen} />
      <Stack.Screen name="ScheduleBuilder" component={ScheduleBuilderScreen} />
      <Stack.Screen name="ShotList" component={ShotListScreen} />
      <Stack.Screen name="Checklist" component={ChecklistScreen} />
      <Stack.Screen name="ContactDirectory" component={ContactDirectoryScreen} />
    </Stack.Navigator>
  );
}
