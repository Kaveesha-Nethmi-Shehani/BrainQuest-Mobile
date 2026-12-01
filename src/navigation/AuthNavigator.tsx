import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import MathChallengeScreen from '../screens/MathChallengeScreen';

type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  MathChallenge: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

type AuthNavigatorProps = {
  initialRouteName: 'Login' | 'Home';
};

export default function AuthNavigator({
  initialRouteName,
}: AuthNavigatorProps) {
  return (
    <Stack.Navigator
      initialRouteName={initialRouteName}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="MathChallenge"component={MathChallengeScreen}/>
    </Stack.Navigator>
  );
}