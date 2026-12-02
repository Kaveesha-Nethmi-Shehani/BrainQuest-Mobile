import React, { useEffect, useState } from 'react';
import {
  View,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { onAuthStateChanged, User } from 'firebase/auth';

import AuthNavigator from './src/navigation/AuthNavigator';
import { auth } from './src/services/firebaseConfig';
import { store } from './src/redux/store';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#8B5CF6" />
      </View>
    );
  }

  return (
    <Provider store={store}>
      <NavigationContainer>
        <AuthNavigator
          key={user ? 'Home' : 'Login'}
          initialRouteName={user ? 'Home' : 'Login'}
        />
      </NavigationContainer>
    </Provider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#1A103D',
    justifyContent: 'center',
    alignItems: 'center',
  },
});