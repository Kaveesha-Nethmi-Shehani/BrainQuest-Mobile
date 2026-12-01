import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function DifficultySelectionScreen({ navigation }: any) {

  const selectDifficulty = (level: string) => {
    navigation.navigate('MathChallenge', {
      difficulty: level,
    });
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Choose Your Level 🎯</Text>

      <Text style={styles.subtitle}>
        Select your difficulty level
      </Text>

      <TouchableOpacity
        style={styles.easyButton}
        onPress={() => selectDifficulty('Easy')}
      >
        <Text style={styles.buttonTitle}>Easy 🟢</Text>
        <Text style={styles.description}>Simple Questions</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.mediumButton}
        onPress={() => selectDifficulty('Medium')}
      >
        <Text style={styles.buttonTitle}>Medium 🟡</Text>
        <Text style={styles.description}>Moderate Questions</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.hardButton}
        onPress={() => selectDifficulty('Hard')}
      >
        <Text style={styles.buttonTitle}>Hard 🔴</Text>
        <Text style={styles.description}>Difficult Questions</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8F6FF',
    justifyContent: 'center',
    padding: 25,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#32146D',
    textAlign: 'center',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: '#817797',
    textAlign: 'center',
    marginBottom: 35,
  },

  easyButton: {
    backgroundColor: '#D8F5E5',
    padding: 22,
    borderRadius: 18,
    marginBottom: 18,
    alignItems: 'center',
  },

  mediumButton: {
    backgroundColor: '#FFF1C2',
    padding: 22,
    borderRadius: 18,
    marginBottom: 18,
    alignItems: 'center',
  },

  hardButton: {
    backgroundColor: '#FFDADA',
    padding: 22,
    borderRadius: 18,
    alignItems: 'center',
  },

  buttonTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#32146D',
  },

  description: {
    fontSize: 14,
    color: '#5B5070',
    marginTop: 5,
  },

});