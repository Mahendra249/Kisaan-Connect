import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ExploreScreen from '../screens/ExploreScreen';
import SeedMarketScreen from '../screens/SeedMarketScreen';
import RentHaalScreen from '../screens/RentHaalScreen';
import SearchScreen from '../screens/SearchScreen';

const Stack = createNativeStackNavigator();

export default function ExploreStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ExploreMain" component={ExploreScreen} />
      <Stack.Screen name="SeedMarket" component={SeedMarketScreen} />
      <Stack.Screen name="RentHaal" component={RentHaalScreen} />
      <Stack.Screen name="Search" component={SearchScreen} />
    </Stack.Navigator>
  );
}
