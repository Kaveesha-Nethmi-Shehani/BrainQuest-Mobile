import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../redux/store';

import {
  addScore,
  resetScore,
} from '../redux/gameSlice';

import { getChallengesByType } from '../services/challengeService';

import type {
  BrainChallenge,
  DifficultyLevel,
} from '../types/BrainChallenge';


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

type MathQuestion = {
  title: string;
  question: string;
  options: string[];
  answer: string;
  points: number;
};


export default function MathChallengeScreen({
  route,
  navigation,
}: Props) {

  const difficulty = route.params.difficulty as DifficultyLevel;

  // REDUX
  const dispatch = useDispatch<AppDispatch>();

  const score = useSelector(
    (state: RootState) => state.game.score
  );

  const [firebaseQuestions, setFirebaseQuestions] = useState<BrainChallenge[]>([]);

  const [loading, setLoading] = useState(true);

  const [timeLeft, setTimeLeft] = useState(60);

  const [questionNumber, setQuestionNumber] = useState(1);

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const [gameOver, setGameOver] = useState(false);


  // RESET SCORE WHEN LEVEL CHANGES

  useEffect(() => {

    dispatch(resetScore());

  }, [difficulty, dispatch]);


  // HARDCODED QUESTIONS

  const hardcodedQuestions: Record<DifficultyLevel, MathQuestion[]> = {

    Easy: [
      {
        title: 'Basic Addition',
        question: '5 + 3 = ?',
        options: ['6', '8', '10', '12'],
        answer: '8',
        points: 10,
      },
      {
        title: 'Subtraction',
        question: '10 - 4 = ?',
        options: ['4', '5', '6', '7'],
        answer: '6',
        points: 10,
      },
      {
        title: 'Multiplication',
        question: '2 × 3 = ?',
        options: ['5', '6', '7', '8'],
        answer: '6',
        points: 10,
      },
      {
        title: 'Division',
        question: '20 ÷ 4 = ?',
        options: ['4', '5', '6', '8'],
        answer: '5',
        points: 10,
      },
      {
        title: 'Addition',
        question: '15 + 5 = ?',
        options: ['18', '20', '22', '25'],
        answer: '20',
        points: 10,
      },
    ],

    Medium: [
      {
        title: 'Multiplication',
        question: '25 × 4 = ?',
        options: ['90', '100', '110', '120'],
        answer: '100',
        points: 20,
      },
      {
        title: 'Division',
        question: '100 ÷ 5 = ?',
        options: ['10', '15', '20', '25'],
        answer: '20',
        points: 20,
      },
      {
        title: 'Mixed Operations',
        question: '(15 + 5) × 2 = ?',
        options: ['30', '35', '40', '45'],
        answer: '40',
        points: 20,
      },
      {
        title: 'Subtraction',
        question: '75 - 28 = ?',
        options: ['45', '47', '49', '50'],
        answer: '47',
        points: 20,
      },
      {
        title: 'Multiplication',
        question: '12 × 6 = ?',
        options: ['62', '68', '72', '76'],
        answer: '72',
        points: 20,
      },
    ],

    Hard: [
      {
        title: 'Advanced Calculation',
        question: '(25 × 4) + 35 = ?',
        options: ['125', '135', '145', '155'],
        answer: '135',
        points: 30,
      },
      {
        title: 'Mixed Operations',
        question: '144 ÷ 12 + 18 × 3 = ?',
        options: ['54', '60', '66', '72'],
        answer: '66',
        points: 30,
      },
      {
        title: 'Advanced Calculation',
        question: '(50 + 25) × 4 - 60 = ?',
        options: ['220', '230', '240', '250'],
        answer: '240',
        points: 30,
      },
      {
        title: 'Division',
        question: '125 × 4 ÷ 5 = ?',
        options: ['80', '90', '100', '110'],
        answer: '100',
        points: 30,
      },
      {
        title: 'Mixed Operations',
        question: '250 - (15 × 8) = ?',
        options: ['120', '130', '140', '150'],
        answer: '130',
        points: 30,
      },
    ],

  };


  // LOAD FIREBASE QUESTIONS

  useEffect(() => {

    let isMounted = true;

    const loadQuestions = async () => {

      try {

        setLoading(true);

        const data = await getChallengesByType(
          'Math',
          difficulty
        );

        if (isMounted) {
          setFirebaseQuestions(data);
        }

      } catch (error) {

        console.error('Error loading Firebase questions:', error);

        if (isMounted) {
          setFirebaseQuestions([]);
        }

      } finally {

        if (isMounted) {
          setLoading(false);
        }

      }

    };

    loadQuestions();

    return () => {
      isMounted = false;
    };

  }, [difficulty]);


  // COMBINE QUESTIONS

  const localQuestions = hardcodedQuestions[difficulty];

  const firebaseFormattedQuestions: MathQuestion[] =
    firebaseQuestions.map((challenge) => ({
      title: challenge.title,
      question: challenge.question,
      options: challenge.options.map(String),
      answer: String(challenge.correctAnswer),
      points: challenge.points,
    }));

  const allQuestions: MathQuestion[] = [
    ...localQuestions,
    ...firebaseFormattedQuestions,
  ];

  const currentQuestion = allQuestions[questionNumber - 1];


  // TIMER

  useEffect(() => {

    if (loading || gameOver) return;

    if (timeLeft === 0) {
      setGameOver(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((previousTime) => previousTime - 1);
    }, 1000);

    return () => clearInterval(timer);

  }, [timeLeft, gameOver, loading]);


  // CHECK ANSWER USING REDUX

  const handleAnswer = (answer: string) => {

    if (selectedAnswer !== null || gameOver) return;

    setSelectedAnswer(answer);

    if (answer === currentQuestion.answer) {

      dispatch(addScore(currentQuestion.points));

    }

  };


  // NEXT QUESTION

  const handleNext = () => {

    if (questionNumber < allQuestions.length) {

      setQuestionNumber((previous) => previous + 1);

      setSelectedAnswer(null);

    } else {

      setGameOver(true);

    }

  };


  // RESTART CURRENT LEVEL

  const handleRestart = () => {

    dispatch(resetScore());

    setTimeLeft(60);

    setQuestionNumber(1);

    setSelectedAnswer(null);

    setGameOver(false);

  };


  // NEXT LEVEL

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


  // BACK TO GAMES

  const handleBackToGames = () => {

    navigation.replace('Home');

  };


  // LOADING SCREEN

  if (loading) {

    return (

      <View style={styles.container}>

        <ActivityIndicator
          size="large"
          color="#6C3CE9"
        />

        <Text style={styles.loadingText}>
          Loading Questions...
        </Text>

      </View>

    );

  }


  // MAIN GAME SCREEN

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
            Question {questionNumber} / {allQuestions.length}
          </Text>


          <View style={styles.questionCard}>

            <Text style={styles.challengeTitle}>
              {currentQuestion.title}
            </Text>

            <Text style={styles.question}>
              {currentQuestion.question}
            </Text>

          </View>


          {currentQuestion.options.map((option, index) => (

            <TouchableOpacity

              key={index}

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

                {questionNumber < allQuestions.length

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


// STYLES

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

  challengeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6C3CE9',
    textAlign: 'center',
    marginBottom: 12,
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

  loadingText: {
    fontSize: 17,
    color: '#6C3CE9',
    marginTop: 15,
    textAlign: 'center',
  },

});