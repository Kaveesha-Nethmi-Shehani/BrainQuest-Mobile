import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';

export default function MathChallengeScreen() {

  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [gameOver, setGameOver] = useState(false);

  const questions = [
    {
      question: '12 + 8 = ?',
      options: [18, 20, 22, 24],
      answer: 20,
    },
    {
      question: '15 × 3 = ?',
      options: [35, 40, 45, 50],
      answer: 45,
    },
    {
      question: '50 - 17 = ?',
      options: [30, 33, 35, 37],
      answer: 33,
    },
    {
      question: '100 - 58 = ?',
      options: [40, 42, 45, 47],
      answer: 42,
    },
    {
      question: '65- 12 = ?',
      options: [53, 55, 20, 37],
      answer: 53,
    },
     {
      question: '100 * 12 = ?',
      options: [1200, 1250, 1300, 1350],
      answer: 1200,
    },
    {
      question: '50 / 8= ?',
      options: [6.25, 6.5, 6.75, 7],
      answer: 6.25,
    },
  ];

  const currentQuestion = questions[questionNumber - 1];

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
      setScore((previousScore) => previousScore + 10);
    }
  };

  // Next Question
  const handleNext = () => {

    if (questionNumber < questions.length) {

      setQuestionNumber((previous) => previous + 1);

      setSelectedAnswer(null);

    } else {

      setGameOver(true);

    }
  };

  // Restart Game
  const handleRestart = () => {

    setScore(0);
    setTimeLeft(60);
    setQuestionNumber(1);
    setSelectedAnswer(null);
    setGameOver(false);

  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Math Challenge 🧮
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
            Question {questionNumber} / {questions.length}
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
                {questionNumber < questions.length
                  ? 'Next Question →'
                  : 'Finish Challenge'}
              </Text>

            </TouchableOpacity>

          )}

        </>

      ) : (

        <View style={styles.resultCard}>

          <Text style={styles.resultTitle}>
            Challenge Completed! 🏆
          </Text>

          <Text style={styles.finalScore}>
            Your Score: {score}
          </Text>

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
    marginBottom: 20,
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
    fontSize: 30,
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

  restartButton: {
    backgroundColor: '#6C3CE9',
    padding: 15,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },

  restartText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

});