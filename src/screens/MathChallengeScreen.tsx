import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  DifficultySelection: undefined;
  MathChallenge: { difficulty: string };
};

type Props = NativeStackScreenProps<
  RootStackParamList,
  'MathChallenge'
>;

export default function MathChallengeScreen({ route, navigation }: Props) {

  const difficulty = route.params.difficulty;

  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [gameOver, setGameOver] = useState(false);

  // Questions based on difficulty
  const questions = {

    Easy: [
      {
        question: '5 + 3 = ?',
        options: [6, 8, 10, 12],
        answer: 8,
      },
      {
        question: '10 - 4 = ?',
        options: [4, 5, 6, 7],
        answer: 6,
      },
      {
        question: '2 × 3 = ?',
        options: [5, 6, 7, 8],
        answer: 6,
      },
      {
        question: '20 ÷ 4 = ?',
        options: [4, 5, 6, 8],
        answer: 5,
      },
      {
        question: '15 + 5 = ?',
        options: [18, 20, 22, 25],
        answer: 20,
      },
    ],

    Medium: [
      {
        question: '25 × 4 = ?',
        options: [90, 100, 110, 120],
        answer: 100,
      },
      {
        question: '100 ÷ 5 = ?',
        options: [10, 15, 20, 25],
        answer: 20,
      },
      {
        question: '(15 + 5) × 2 = ?',
        options: [30, 35, 40, 45],
        answer: 40,
      },
      {
        question: '75 - 28 = ?',
        options: [45, 47, 49, 50],
        answer: 47,
      },
      {
        question: '12 × 6 = ?',
        options: [62, 68, 72, 76],
        answer: 72,
      },
    ],

    Hard: [
      {
        question: '(25 × 4) + 35 = ?',
        options: [125, 135, 145, 155],
        answer: 135,
      },
      {
        question: '144 ÷ 12 + 18 × 3 = ?',
        options: [54, 60, 66, 72],
        answer: 66,
      },
      {
        question: '(50 + 25) × 4 - 60 = ?',
        options: [220, 230, 240, 250],
        answer: 240,
      },
      {
        question: '125 × 4 ÷ 5 = ?',
        options: [80, 90, 100, 110],
        answer: 100,
      },
      {
        question: '250 - (15 × 8) = ?',
        options: [120, 130, 140, 150],
        answer: 130,
      },
    ],

  };

  const currentQuestions =
    questions[difficulty as keyof typeof questions] || questions.Easy;

  const currentQuestion = currentQuestions[questionNumber - 1];

  const points =
    difficulty === 'Easy' ? 10 :
    difficulty === 'Medium' ? 20 : 30;

  // Timer
  useEffect(() => {

    if (gameOver) return;

    if (timeLeft === 0) {
      setGameOver(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((previousTime) => previousTime - 1);
    }, 1000);

    return () => clearInterval(timer);

  }, [timeLeft, gameOver]);

  // Check Answer
  const handleAnswer = (answer: number) => {

    if (selectedAnswer !== null || gameOver) return;

    setSelectedAnswer(answer);

    if (answer === currentQuestion.answer) {
      setScore((previousScore) => previousScore + points);
    }
  };

  // Next Question
  const handleNext = () => {

    if (questionNumber < currentQuestions.length) {

      setQuestionNumber((previous) => previous + 1);
      setSelectedAnswer(null);

    } else {

      setGameOver(true);

    }
  };

  // Restart Current Level
  const handleRestart = () => {

    setScore(0);
    setTimeLeft(60);
    setQuestionNumber(1);
    setSelectedAnswer(null);
    setGameOver(false);

  };

  // Next Level
  const handleNextLevel = () => {

    const nextDifficulty =
      difficulty === 'Easy' ? 'Medium' :
      difficulty === 'Medium' ? 'Hard' : null;

    if (nextDifficulty) {

      navigation.replace('MathChallenge', {
        difficulty: nextDifficulty,
      });

    }
  };

  // Back to Games
  const handleBackToGames = () => {

    navigation.replace('Home');

  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Math Challenge 🧮
      </Text>

      <Text style={styles.difficulty}>
        Level: {difficulty}
      </Text>

      <Text style={styles.timer}>
        ⏱️ Time Left: {timeLeft}s
      </Text>

      <Text style={styles.score}>
        Score: {score}
      </Text>

      {!gameOver ? (

        <>

          <Text style={styles.questionNumber}>
            Question {questionNumber} / {currentQuestions.length}
          </Text>

          <View style={styles.questionCard}>

            <Text style={styles.question}>
              {currentQuestion.question}
            </Text>

          </View>

          {currentQuestion.options.map((option) => (

            <TouchableOpacity
              key={option}
              style={[
                styles.optionButton,
                selectedAnswer === option && styles.selectedOption,
              ]}
              onPress={() => handleAnswer(option)}
              disabled={selectedAnswer !== null}
            >

              <Text style={styles.optionText}>
                {option}
              </Text>

            </TouchableOpacity>

          ))}

          {selectedAnswer !== null && (

            <Text style={styles.feedback}>
              {selectedAnswer === currentQuestion.answer
                ? 'Correct Answer! 🎉'
                : 'Wrong Answer!'}
            </Text>

          )}

          {selectedAnswer !== null && (

            <TouchableOpacity
              style={styles.nextButton}
              onPress={handleNext}
            >

              <Text style={styles.nextButtonText}>
                {questionNumber < currentQuestions.length
                  ? 'Next Question →'
                  : 'Finish Challenge'}
              </Text>

            </TouchableOpacity>

          )}

        </>

      ) : (

        <View style={styles.resultCard}>

          <Text style={styles.resultTitle}>
            {timeLeft === 0
              ? "Time's Up! ⏰"
              : difficulty === 'Hard'
              ? 'All Levels Completed! 🏆'
              : 'Challenge Completed! 🎉'}
          </Text>

          <Text style={styles.finalScore}>
            Your Score: {score}
          </Text>

          <Text style={styles.difficulty}>
            Difficulty: {difficulty}
          </Text>

          {/* Next Level Button */}

          {timeLeft > 0 && difficulty !== 'Hard' && (

            <TouchableOpacity
              style={styles.nextButton}
              onPress={handleNextLevel}
            >

              <Text style={styles.nextButtonText}>
                Next Level →
              </Text>

            </TouchableOpacity>

          )}

          {/* Back to Games Button */}

          {timeLeft > 0 && difficulty === 'Hard' && (

            <TouchableOpacity
              style={styles.backButton}
              onPress={handleBackToGames}
            >

              <Text style={styles.backButtonText}>
                🏠 Back to Games
              </Text>

            </TouchableOpacity>

          )}

          {/* Play Again Button */}

          <TouchableOpacity
            style={styles.restartButton}
            onPress={handleRestart}
          >

            <Text style={styles.restartText}>
              Play Again
            </Text>

          </TouchableOpacity>

        </View>

      )}

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8F6FF',
    padding: 20,
    justifyContent: 'center',
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#32146D',
    textAlign: 'center',
    marginBottom: 12,
  },

  difficulty: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#6C3CE9',
    textAlign: 'center',
    marginBottom: 12,
  },

  timer: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#E65B5B',
    textAlign: 'center',
    marginBottom: 15,
  },

  score: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6C3CE9',
    textAlign: 'right',
    marginBottom: 15,
  },

  questionNumber: {
    fontSize: 15,
    color: '#817797',
    textAlign: 'center',
    marginBottom: 20,
  },

  questionCard: {
    backgroundColor: '#E9DDFF',
    padding: 30,
    borderRadius: 20,
    marginBottom: 25,
  },

  question: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#32146D',
    textAlign: 'center',
  },

  optionButton: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E9DDFF',
    alignItems: 'center',
  },

  selectedOption: {
    backgroundColor: '#FFD666',
  },

  optionText: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#32146D',
  },

  feedback: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#6C3CE9',
    textAlign: 'center',
    marginVertical: 15,
  },

  nextButton: {
    backgroundColor: '#6C3CE9',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 12,
  },

  nextButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  resultCard: {
    backgroundColor: '#E9DDFF',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
  },

  resultTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#32146D',
    textAlign: 'center',
  },

  finalScore: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6C3CE9',
    marginVertical: 20,
  },

  backButton: {
    backgroundColor: '#FFD666',
    padding: 15,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
  },

  backButtonText: {
    color: '#32146D',
    fontSize: 16,
    fontWeight: 'bold',
  },

  restartButton: {
    backgroundColor: '#6C3CE9',
    padding: 15,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
  },

  restartText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

});