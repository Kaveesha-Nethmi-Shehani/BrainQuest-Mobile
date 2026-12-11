import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { loginUser } from '../services/authService';

export default function LoginScreen() {
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing Details', 'Please enter your email and password.');
      return;
    }

    try {
      setLoading(true);
      await loginUser(email.trim(), password);
      Alert.alert('Login Successful!', 'Welcome to BrainQuest!');
      navigation.replace('Home');

    } catch (error: any) {
      let message = 'Something went wrong. Please try again.';

      if (
        error.code === 'auth/invalid-credential' ||
        error.code === 'auth/wrong-password' ||
        error.code === 'auth/user-not-found'
      ) {
        message = 'Invalid email or password.';
      } else if (error.code === 'auth/invalid-email') {
        message = 'Please enter a valid email address.';
      } else if (error.code === 'auth/network-request-failed') {
        message = 'Please check your internet connection.';
      }

      Alert.alert('Login Failed', message);

    } finally {
      setLoading(false);
    }
  };

  // Use the JSX
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>🧠</Text>

        <Text style={styles.title}>BrainQuest</Text>

        <Text style={styles.subtitle}>
          Train Your Brain, Challenge Yourself!
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.welcome}>Welcome Back!</Text>

        <Text style={styles.description}>
          Login to continue your brain training journey.
        </Text>

        <Text style={styles.label}>Email Address</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          placeholderTextColor="#A7A0B8"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>

        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Enter your password"
            placeholderTextColor="#A7A0B8"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />

          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
          >
            <Text style={styles.showText}>
              {showPassword ? 'Hide' : 'Show'}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.forgotButton}>
          <Text style={styles.forgotText}>
            Forgot Password?
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.loginButtonText}>Login</Text>
          )}
        </TouchableOpacity>

        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>
            Don't have an account?
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.registerLink}> Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#1A103D',
    justifyContent: 'center',
    padding: 25,
  },

  header: {
    alignItems: 'center',
    marginBottom: 35,
  },

  logo: {
    fontSize: 65,
    marginBottom: 10,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#8B5CF6',
  },

  subtitle: {
    fontSize: 14,
    color: '#C4B5FD',
    marginTop: 8,
  },

  form: {
    backgroundColor: '#24134F',
    padding: 25,
    borderRadius: 20,
    elevation: 6,
  },

  welcome: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  description: {
    fontSize: 13,
    color: '#A7A0B8',
    marginTop: 8,
    marginBottom: 25,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
    marginTop: 12,
  },

  input: {
    height: 52,
    backgroundColor: '#352267',
    borderWidth: 1,
    borderColor: '#5B35B5',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 14,
    color: '#FFFFFF',
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#352267',
    borderWidth: 1,
    borderColor: '#5B35B5',
    borderRadius: 10,
    paddingHorizontal: 15,
  },

  passwordInput: {
    flex: 1,
    height: 52,
    fontSize: 14,
    color: '#FFFFFF',
  },

  showText: {
    color: '#C4B5FD',
    fontWeight: '600',
  },

  forgotButton: {
    alignItems: 'flex-end',
    marginTop: 15,
  },

  forgotText: {
    color: '#C4B5FD',
    fontSize: 13,
    fontWeight: '600',
  },

  loginButton: {
    backgroundColor: '#5B35B5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },

  registerText: {
    color: '#A7A0B8',
    fontSize: 13,
  },

  registerLink: {
    color: '#C4B5FD',
    fontSize: 13,
    fontWeight: 'bold',
  },
});