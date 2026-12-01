import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import {
  addChallenge,
  getAllChallenges,
  updateChallenge,
  deleteChallenge,
} from '../services/challengeService';

import {
  BrainChallenge,
  ChallengeType,
  DifficultyLevel,
} from '../types/BrainChallenge';

export default function ChallengeManagementScreen() {

  const [challenges, setChallenges] = useState<BrainChallenge[]>([]);

  const [title, setTitle] = useState('');
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [points, setPoints] = useState('10');

  const [type, setType] = useState<ChallengeType>('Math');

  const [difficulty, setDifficulty] =
    useState<DifficultyLevel>('Easy');

  const [editingId, setEditingId] = useState<string | null>(null);

  // READ - Load all challenges
  const loadChallenges = async () => {
    try {
      const data = await getAllChallenges();
      setChallenges(data);
    } catch (error) {
      Alert.alert('Error', 'Unable to load challenges.');
    }
  };

  useEffect(() => {
    loadChallenges();
  }, []);

  // Clear Form
  const clearForm = () => {
    setTitle('');
    setQuestion('');
    setOptions('');
    setCorrectAnswer('');
    setPoints('10');
    setType('Math');
    setDifficulty('Easy');
    setEditingId(null);
  };

  // CREATE / UPDATE
  const handleSaveChallenge = async () => {

    if (
      !title.trim() ||
      !question.trim() ||
      !options.trim() ||
      !correctAnswer.trim() ||
      !points.trim()
    ) {
      Alert.alert('Validation', 'Please fill all fields.');
      return;
    }

    const challengePoints = Number(points);

    if (!Number.isInteger(challengePoints) || challengePoints <= 0) {
      Alert.alert('Validation', 'Enter a valid points value.');
      return;
    }

    const challengeData: BrainChallenge = {
      title: title.trim(),
      question: question.trim(),
      options: options.split(',').map(item => item.trim()),
      correctAnswer: correctAnswer.trim(),
      points: challengePoints,
      type,
      difficulty,
      isActive: true,
    };

    if (
      challengeData.options.length < 2 ||
      challengeData.options.some(option => !option)
    ) {
      Alert.alert('Validation', 'Enter at least two valid options.');
      return;
    }

    if (!challengeData.options.includes(challengeData.correctAnswer)) {
      Alert.alert(
        'Validation',
        'Correct answer must match one of the options.'
      );
      return;
    }

    try {

      if (editingId) {

        // UPDATE
        await updateChallenge(editingId, challengeData);

        Alert.alert('Success', 'Challenge updated successfully!');

      } else {

        // CREATE
        await addChallenge(challengeData);

        Alert.alert('Success', 'New challenge added successfully!');
      }

      clearForm();
      loadChallenges();

    } catch (error) {
      Alert.alert('Error', 'Unable to save challenge.');
    }
  };

  // EDIT - Load selected challenge into form
  const handleEdit = (challenge: BrainChallenge) => {

    setEditingId(challenge.id || null);

    setTitle(challenge.title);
    setQuestion(challenge.question);
    setOptions(challenge.options.join(', '));
    setCorrectAnswer(challenge.correctAnswer);
    setPoints(challenge.points.toString());

    setType(challenge.type);
    setDifficulty(challenge.difficulty);
  };

  // DELETE
  const handleDelete = (id: string) => {

    Alert.alert(
      'Delete Challenge',
      'Are you sure you want to delete this challenge?',

      [
        {
          text: 'Cancel',
          style: 'cancel',
        },

        {
          text: 'Delete',
          style: 'destructive',

          onPress: async () => {
            try {

              await deleteChallenge(id);

              Alert.alert('Success', 'Challenge deleted successfully!');

              loadChallenges();

            } catch (error) {
              Alert.alert('Error', 'Unable to delete challenge.');
            }
          },
        },
      ]
    );
  };

  // Reusable selection buttons
  const renderSelection = (
    values: string[],
    selectedValue: string,
    onSelect: (value: any) => void
  ) => {

    return (
      <View style={styles.selectionContainer}>

        {values.map(value => (

          <TouchableOpacity
            key={value}
            style={[
              styles.selectionButton,
              selectedValue === value && styles.selectedButton,
            ]}
            onPress={() => onSelect(value)}
          >

            <Text
              style={[
                styles.selectionText,
                selectedValue === value && styles.selectedText,
              ]}
            >
              {value}
            </Text>

          </TouchableOpacity>

        ))}

      </View>
    );
  };

  return (

    <ScrollView style={styles.container}>

      <Text style={styles.heading}>
        Challenge Management 🧠
      </Text>

      <Text style={styles.subtitle}>
        Manage Math, Memory and Logic Challenges
      </Text>

      {/* FORM */}

      <View style={styles.formCard}>

        <Text style={styles.formTitle}>
          {editingId ? 'Update Challenge' : 'Add New Challenge'}
        </Text>

        <Text style={styles.label}>Challenge Title</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter challenge title"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Game Type</Text>

        {renderSelection(
          ['Math', 'Memory', 'Logic'],
          type,
          setType
        )}

        <Text style={styles.label}>Difficulty</Text>

        {renderSelection(
          ['Easy', 'Medium', 'Hard'],
          difficulty,
          setDifficulty
        )}

        <Text style={styles.label}>Question</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter question"
          value={question}
          onChangeText={setQuestion}
          multiline
        />

        <Text style={styles.label}>
          Options (Separate using commas)
        </Text>

        <TextInput
          style={styles.input}
          placeholder="10, 15, 20, 25"
          value={options}
          onChangeText={setOptions}
        />

        <Text style={styles.label}>Correct Answer</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter correct answer"
          value={correctAnswer}
          onChangeText={setCorrectAnswer}
        />

        <Text style={styles.label}>Points</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter points"
          value={points}
          onChangeText={setPoints}
          keyboardType="numeric"
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSaveChallenge}
        >

          <Text style={styles.saveButtonText}>
            {editingId ? 'Update Challenge' : 'Add Challenge'}
          </Text>

        </TouchableOpacity>

        {editingId && (

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={clearForm}
          >

            <Text style={styles.cancelText}>
              Cancel Editing
            </Text>

          </TouchableOpacity>

        )}

      </View>

      {/* READ */}

      <Text style={styles.listTitle}>
        All Challenges ({challenges.length})
      </Text>

      {challenges.length === 0 ? (

        <Text style={styles.emptyText}>
          No challenges available. Add your first challenge!
        </Text>

      ) : (

        challenges.map(challenge => (

          <View key={challenge.id} style={styles.challengeCard}>

            <Text style={styles.challengeTitle}>
              {challenge.title}
            </Text>

            <Text style={styles.details}>
              Type: {challenge.type}
            </Text>

            <Text style={styles.details}>
              Difficulty: {challenge.difficulty}
            </Text>

            <Text style={styles.details}>
              Question: {challenge.question}
            </Text>

            <Text style={styles.details}>
              Options: {challenge.options.join(', ')}
            </Text>

            <Text style={styles.details}>
              Correct Answer: {challenge.correctAnswer}
            </Text>

            <Text style={styles.details}>
              Points: {challenge.points}
            </Text>

            <View style={styles.actionContainer}>

              <TouchableOpacity
                style={styles.editButton}
                onPress={() => handleEdit(challenge)}
              >

                <Text style={styles.actionText}>
                  Edit
                </Text>

              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => {
                  if (challenge.id) {
                    handleDelete(challenge.id);
                  }
                }}
              >

                <Text style={styles.actionText}>
                  Delete
                </Text>

              </TouchableOpacity>

            </View>

          </View>

        ))

      )}

    </ScrollView>
  );
}

// STYLES

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8F6FF',
    padding: 20,
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#32146D',
    marginTop: 30,
  },

  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 5,
    marginBottom: 20,
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    elevation: 3,
    marginBottom: 25,
  },

  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6C3CE9',
    marginBottom: 15,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#32146D',
    marginTop: 12,
    marginBottom: 7,
  },

  input: {
    backgroundColor: '#F3EEFF',
    borderRadius: 9,
    padding: 12,
    fontSize: 14,
    color: '#32146D',
  },

  selectionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  selectionButton: {
    paddingVertical: 9,
    paddingHorizontal: 13,
    backgroundColor: '#E9DDFF',
    borderRadius: 8,
  },

  selectedButton: {
    backgroundColor: '#6C3CE9',
  },

  selectionText: {
    color: '#32146D',
    fontWeight: '600',
  },

  selectedText: {
    color: '#FFFFFF',
  },

  saveButton: {
    backgroundColor: '#6C3CE9',
    padding: 14,
    borderRadius: 10,
    marginTop: 22,
    alignItems: 'center',
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  cancelButton: {
    backgroundColor: '#E9DDFF',
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
  },

  cancelText: {
    color: '#32146D',
    fontWeight: 'bold',
  },

  listTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#32146D',
    marginBottom: 15,
  },

  emptyText: {
    color: '#777',
    textAlign: 'center',
    marginVertical: 20,
  },

  challengeCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
  },

  challengeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6C3CE9',
    marginBottom: 10,
  },

  details: {
    color: '#444',
    fontSize: 14,
    marginBottom: 5,
  },

  actionContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },

  editButton: {
    flex: 1,
    backgroundColor: '#35B779',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
  },

  deleteButton: {
    flex: 1,
    backgroundColor: '#E74C3C',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
  },

  actionText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

});