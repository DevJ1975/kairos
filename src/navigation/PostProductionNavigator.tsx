import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { PostProductionStackParamList } from './types';
import { PostProductionHomeScreen } from '../screens/post-production/PostProductionHomeScreen';
import { DeliverablesBoardScreen } from '../screens/post-production/DeliverablesBoardScreen';
import { DeliverableDetailScreen } from '../screens/post-production/DeliverableDetailScreen';
import { FeedbackLogScreen } from '../screens/post-production/FeedbackLogScreen';
import { TranslationTrackerScreen } from '../screens/post-production/TranslationTrackerScreen';
import { DeliverySummaryScreen } from '../screens/post-production/DeliverySummaryScreen';

const Stack = createStackNavigator<PostProductionStackParamList>();

export function PostProductionNavigator({ productionId }: { productionId: string }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="PostProductionHome"
        component={PostProductionHomeScreen}
        initialParams={{ productionId }}
      />
      <Stack.Screen name="DeliverablesBoard" component={DeliverablesBoardScreen} />
      <Stack.Screen name="DeliverableDetail" component={DeliverableDetailScreen} />
      <Stack.Screen name="FeedbackLog" component={FeedbackLogScreen} />
      <Stack.Screen name="TranslationTracker" component={TranslationTrackerScreen} />
      <Stack.Screen name="DeliverySummary" component={DeliverySummaryScreen} />
    </Stack.Navigator>
  );
}
