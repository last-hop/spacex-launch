import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import SplashScreen from '../screens/splashScreen';
import HomeScreen from '../screens/homeScreen';
import DetailsScreen from '../screens/detailsScreen';

// Define your navigation param list
export type RootStackParamList = {
  Splash: undefined;
  Home: undefined;
  Details: { launchpadId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerStyle: { backgroundColor: 'black' },
          headerTintColor: 'white',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: '🚀 SpaceX Explorer' }}
        />
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{ title: 'Launchpad Details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
