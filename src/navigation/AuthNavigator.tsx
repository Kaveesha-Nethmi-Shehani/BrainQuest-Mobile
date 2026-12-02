import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import MathChallengeScreen from '../screens/MathChallengeScreen';
import MemoryChallengeScreen from '../screens/MemoryChallengeScreen';
import LogicChallengeScreen from '../screens/LogicChallengeScreen';
import DifficultySelectionScreen from '../screens/DifficultySelectionScreen';
import ChallengeManagementScreen from '../screens/ChallengeManagementScreen';

type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;

  DifficultySelection: {
    game: 'Math' | 'Memory' | 'Logic';
  };

  MathChallenge: {
    difficulty: string;
  };

  MemoryChallenge: {
    difficulty: string;
  };

  LogicChallenge: {
    difficulty: string;
  };

  ChallengeManagement: undefined;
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

      <Stack.Screen
        name="Login"
        component={LoginScreen}
      />

      <Stack.Screen
        name="Register"
        component={RegisterScreen}
      />

      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />

      <Stack.Screen
        name="DifficultySelection"
        component={DifficultySelectionScreen}
      />

      <Stack.Screen
        name="MathChallenge"
        component={MathChallengeScreen}
      />

      <Stack.Screen
        name="MemoryChallenge"
        component={MemoryChallengeScreen}
      />

      <Stack.Screen
        name="LogicChallenge"
        component={LogicChallengeScreen}
      />

      <Stack.Screen
        name="ChallengeManagement"
        component={ChallengeManagementScreen}
      />

    </Stack.Navigator>

  );
}