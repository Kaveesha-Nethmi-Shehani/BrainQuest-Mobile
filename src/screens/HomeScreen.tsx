import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebaseConfig';

export default function HomeScreen({ navigation }: any) {

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.replace('Login');
    } catch (error) {
      console.log('Logout Error:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BrainQuest 🧠</Text>

      <Text style={styles.subtitle}>
        Welcome to BrainQuest!
      </Text>

      <Text style={styles.description}>
        Train Your Brain. Improve Your Mind.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogout}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A103D',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 22,
    color: '#C4B5FD',
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    color: '#A7A0B8',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#5B35B5',
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});