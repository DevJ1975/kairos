import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { OnSetStackParamList } from './types';
import { OnSetHomeScreen } from '../screens/on-set/OnSetHomeScreen';
import { RunSheetScreen } from '../screens/on-set/RunSheetScreen';
import { ActivityDetailScreen } from '../screens/on-set/ActivityDetailScreen';
import { SubjectCardsScreen } from '../screens/on-set/SubjectCardsScreen';
import { ShotListCheckOffScreen } from '../screens/on-set/ShotListCheckOffScreen';
import { QuickNotesScreen } from '../screens/on-set/QuickNotesScreen';
import { CrewInductionScreen } from '../screens/on-set/CrewInductionScreen';

const Stack = createStackNavigator<OnSetStackParamList>();

export function OnSetNavigator({ productionId }: { productionId: string }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="OnSetHome"
        component={OnSetHomeScreen}
        initialParams={{ productionId }}
      />
      <Stack.Screen name="RunSheet" component={RunSheetScreen} />
      <Stack.Screen name="ActivityDetail" component={ActivityDetailScreen} />
      <Stack.Screen name="SubjectCards" component={SubjectCardsScreen} />
      <Stack.Screen name="ShotListCheckOff" component={ShotListCheckOffScreen} />
      <Stack.Screen name="QuickNotes" component={QuickNotesScreen} />
      <Stack.Screen name="CrewInduction" component={CrewInductionScreen} />
    </Stack.Navigator>
  );
}
