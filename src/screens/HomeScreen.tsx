import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';

import { signOut } from 'firebase/auth';
import { auth } from '../services/firebaseConfig';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type HomeScreenProps = NativeStackScreenProps<
  {
    Login: undefined;
    Register: undefined;
    Home: undefined;
    DifficultySelection: {
      game: 'Math' | 'Memory' | 'Logic';
    };
    MathChallenge: { difficulty: string };
    MemoryChallenge: { difficulty: string };
    ChallengeManagement: undefined;
  },
  'Home'
>;

export default function HomeScreen({ navigation }: HomeScreenProps) {

  const userName = auth.currentUser?.displayName || 'Brain Explorer';

  // Logout Function
  const handleLogout = async () => {
    console.log('Logout button clicked');

    try {
      await signOut(auth);

      console.log('Logout successful');

      Alert.alert(
        'Logout Successful',
        'You have logged out successfully.',
        [
          {
            text: 'OK',
            onPress: () => navigation.replace('Login'),
          },
        ]
      );

    } catch (error) {
      console.log('Logout Error:', error);

      Alert.alert(
        'Error',
        'Unable to logout. Please try again.'
      );
    }
  };

  // Coming Challenges
  const handleChallenge = (challenge: string) => {
    Alert.alert(
      `${challenge} Challenge`,
      'This challenge is coming soon!'
    );
  };

  return (
    <View style={styles.container}>

      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>

        {
        /* Header */
        }
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>
              Hello, {userName} 👋
            </Text>

            <Text style={styles.headerSubtitle}>
              Ready to train your brain?
            </Text>
          </View>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>🧠</Text>
          </View>
        </View>

        {
        /* Daily Challenge */
        }
        <View style={styles.dailyCard}>
          <View style={styles.dailyContent}>

            <Text style={styles.dailyLabel}>
              ⭐ DAILY CHALLENGE
            </Text>

            <Text style={styles.dailyTitle}>
              Challenge Your Mind!
            </Text>

            <Text style={styles.dailyDescription}>
              Complete today's challenge and improve your brain power.
            </Text>

            <TouchableOpacity
              style={styles.dailyButton}
              onPress={() => handleChallenge('Daily')}
            >
              <Text style={styles.dailyButtonText}>
                Play Now →
              </Text>
            </TouchableOpacity>

          </View>

          <Text style={styles.dailyEmoji}>🏆</Text>
        </View>

        {
        /* Categories */
        }
        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Brain Training
          </Text>

          <Text style={styles.sectionSubtitle}>
            Choose your favourite challenge
          </Text>

          <View style={styles.categoryContainer}>

            {
            /* Math Challenge */
            }
            <TouchableOpacity
              style={styles.categoryCard}
              onPress={() =>
                navigation.navigate('DifficultySelection', {
                  game: 'Math',
                })
              }
            >
              <View
                style={[
                  styles.categoryIcon,
                  { backgroundColor: '#E9DDFF' },
                ]}
              >
                <Text style={styles.categoryEmoji}>🧮</Text>
              </View>

              <Text style={styles.categoryTitle}>
                Math Challenge
              </Text>

              <Text style={styles.categoryDescription}>
                Improve your calculation skills
              </Text>

              <Text style={styles.playText}>
                Play Now →
              </Text>
            </TouchableOpacity>

            {
            /* Memory Challenge */
            }
            <TouchableOpacity
              style={styles.categoryCard}
              onPress={() =>
                navigation.navigate('DifficultySelection', {
                  game: 'Memory',
                })
              }
            >
              <View
                style={[
                  styles.categoryIcon,
                  { backgroundColor: '#FFF2C9' },
                ]}
              >
                <Text style={styles.categoryEmoji}>🧠</Text>
              </View>

              <Text style={styles.categoryTitle}>
                Memory Challenge
              </Text>

              <Text style={styles.categoryDescription}>
                Train your memory power
              </Text>

              <Text style={styles.playText}>
                Play Now →
              </Text>
            </TouchableOpacity>

            {
            /* Logic Challenge */
            }
            <TouchableOpacity
              style={styles.categoryCard}
              onPress={() =>
                navigation.navigate('DifficultySelection', {
                  game: 'Logic',
                })
              }
            >
              <View
                style={[
                  styles.categoryIcon,
                  { backgroundColor: '#DDF5E9' },
                ]}
              >
                <Text style={styles.categoryEmoji}>🧩</Text>
              </View>

              <Text style={styles.categoryTitle}>
                Logic Challenge
              </Text>

              <Text style={styles.categoryDescription}>
                Develop your logical thinking
              </Text>

              <Text style={styles.playText}>
                Play Now →
              </Text>
            </TouchableOpacity>

          </View>
        </View>

        {
        /* Progress */
        }
        <View style={styles.progressCard}>

          <Text style={styles.progressTitle}>
            Your Brain Progress 📊
          </Text>

          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>
              Challenges Completed
            </Text>

            <Text style={styles.progressValue}>0</Text>
          </View>

          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>
              Total Score
            </Text>

            <Text style={styles.progressValue}>0</Text>
          </View>

          <Text style={styles.progressNote}>
            Start playing to track your progress!
          </Text>

        </View>

        {
        /* Challenge Management Button */
        }
        <TouchableOpacity
          style={styles.managementButton}
          onPress={() => navigation.navigate('ChallengeManagement')}
        >
          <Text style={styles.managementButtonText}>
            ⚙️ Manage Challenges
          </Text>
        </TouchableOpacity>

        {
        /* Logout */
        }
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>
            Logout
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8F6FF',
    paddingTop: 15,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 25,
  },

  welcome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#32146D',
  },

  headerSubtitle: {
    fontSize: 14,
    color: '#817797',
    marginTop: 5,
  },

  avatar: {
    width: 50,
    height: 50,
    backgroundColor: '#E9DDFF',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 27,
  },

  dailyCard: {
    backgroundColor: '#6C3CE9',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 4,
  },

  dailyContent: {
    flex: 1,
  },

  dailyLabel: {
    color: '#FFD666',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  dailyTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  dailyDescription: {
    color: '#E9DDFF',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 18,
    paddingRight: 5,
  },

  dailyButton: {
    backgroundColor: '#FFD666',
    paddingVertical: 11,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },

  dailyButtonText: {
    color: '#32146D',
    fontWeight: 'bold',
    fontSize: 14,
  },

  dailyEmoji: {
    fontSize: 48,
    marginLeft: 8,
  },

  section: {
    marginTop: 30,
    paddingHorizontal: 20,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#32146D',
  },

  sectionSubtitle: {
    fontSize: 13,
    color: '#817797',
    marginTop: 5,
    marginBottom: 15,
  },

  categoryContainer: {
    gap: 14,
  },

  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F0EBFA',
  },

  categoryIcon: {
    width: 52,
    height: 52,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  categoryEmoji: {
    fontSize: 27,
  },

  categoryTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#32146D',
  },

  categoryDescription: {
    fontSize: 13,
    color: '#817797',
    marginTop: 5,
  },

  playText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#6C3CE9',
    marginTop: 12,
  },

  progressCard: {
    backgroundColor: '#E9DDFF',
    marginHorizontal: 20,
    marginTop: 28,
    padding: 20,
    borderRadius: 18,
  },

  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#32146D',
    marginBottom: 18,
  },

  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  progressLabel: {
    color: '#51416F',
    fontSize: 14,
  },

  progressValue: {
    color: '#6C3CE9',
    fontSize: 16,
    fontWeight: 'bold',
  },

  progressNote: {
    color: '#817797',
    fontSize: 12,
    marginTop: 5,
  },

  managementButton: {
    backgroundColor: '#6C3CE9',
    marginHorizontal: 20,
    marginTop: 20,
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 3,
  },

  managementButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  logoutButton: {
    backgroundColor: '#6C3CE9',
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 30,
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
  },

  logoutText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

});