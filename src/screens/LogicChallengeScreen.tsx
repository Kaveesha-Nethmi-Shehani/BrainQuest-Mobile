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
  DifficultySelection: {
    game: 'Math' | 'Memory' | 'Logic';
  };
  MathChallenge: { difficulty: string };
  MemoryChallenge: { difficulty: string };
  LogicChallenge: { difficulty: string };
  ChallengeManagement: undefined;
};

type Props = NativeStackScreenProps<
  RootStackParamList,
  'LogicChallenge'
>;


type LogicQuestion = {
  question: string;
  options: string[];
  answer: string;
  points: number;
};


export default function LogicChallengeScreen({
  route,
  navigation,
}: Props) {

  const difficulty = route.params.difficulty as DifficultyLevel;

  // REDUX
  const dispatch = useDispatch<AppDispatch>();

  const score = useSelector(
    (state: RootState) => state.game.score
  );


  // STATES
  const [firebaseQuestions, setFirebaseQuestions] = useState<BrainChallenge[]>([]);

  const [loading, setLoading] = useState(true);

  const [timeLeft, setTimeLeft] = useState(60);

  const [questionNumber, setQuestionNumber] = useState(1);

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const [gameOver, setGameOver] = useState(false);


  // RESET SCORE
  useEffect(() => {

    dispatch(resetScore());

  }, [difficulty, dispatch]);


  // HARDCODED LOGIC QUESTIONS
  const hardcodedQuestions: Record<DifficultyLevel, LogicQuestion[]> = {

    Easy: [

      {
        question: 'What comes next? 2, 4, 6, 8, ?',
        options: ['9', '10', '12', '14'],
        answer: '10',
        points: 10,
      },

      {
        question: 'Which one is different?',
        options: ['Apple', 'Mango', 'Carrot', 'Banana'],
        answer: 'Carrot',
        points: 10,
      },

      {
        question: 'If today is Monday, what day is tomorrow?',
        options: ['Sunday', 'Tuesday', 'Wednesday', 'Friday'],
        answer: 'Tuesday',
        points: 10,
      },

    ],


    Medium: [

      {
        question: 'What comes next? 3, 6, 12, 24, ?',
        options: ['36', '42', '48', '50'],
        answer: '48',
        points: 20,
      },

      {
        question: 'All cats are animals. Some animals are black. Are all cats black?',
        options: ['Yes', 'No', 'Always', 'Cannot say'],
        answer: 'Cannot say',
        points: 20,
      },

      {
        question: 'Find the missing number: 5, 10, 20, 40, ?',
        options: ['50', '60', '80', '100'],
        answer: '80',
        points: 20,
      },

    ],


    Hard: [

      {
        question: 'What comes next? 1, 4, 9, 16, 25, ?',
        options: ['30', '35', '36', '49'],
        answer: '36',
        points: 30,
      },

      {
        question: 'If 5 machines make 5 products in 5 minutes, how long do 100 machines take to make 100 products?',
        options: ['5 minutes', '20 minutes', '50 minutes', '100 minutes'],
        answer: '5 minutes',
        points: 30,
      },

      {
        question: 'A father is 40 and his son is 10. After how many years will the father be twice the son’s age?',
        options: ['10', '15', '20', '25'],
        answer: '20',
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
          'Logic',
          difficulty
        );

        if (isMounted) {
          setFirebaseQuestions(data);
        }

      } catch (error) {

        console.error('Error loading Logic questions:', error);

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

  const firebaseFormattedQuestions: LogicQuestion[] =
    firebaseQuestions.map((challenge) => ({
      question: challenge.question,
      options: challenge.options.map(String),
      answer: String(challenge.correctAnswer),
      points: challenge.points,
    }));

  const allQuestions: LogicQuestion[] = [
    ...localQuestions,
    ...firebaseFormattedQuestions,
  ];

  const currentQuestion = allQuestions[questionNumber - 1];


  // RESET SCORE WHEN GAME STARTS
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

    if (
      selectedAnswer !== null ||
      gameOver ||
      !currentQuestion
    ) return;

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


  // RESTART GAME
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

      navigation.replace('LogicChallenge', {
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
          Loading Logic Challenges...
        </Text>

      </View>
    );

  }


  // MAIN SCREEN
  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Logic Challenge 🧠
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
              Solve the Logic Puzzle
            </Text>

            <Text style={styles.instruction}>
              Read the question carefully!
            </Text>

            <Text style={styles.logicQuestion}>
              {currentQuestion?.question}
            </Text>

          </View>


          {currentQuestion?.options.map((option, index) => (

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

              {selectedAnswer === currentQuestion?.answer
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
    alignItems: 'center',
  },

  challengeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6C3CE9',
    textAlign: 'center',
    marginBottom: 15,
  },

  instruction: {
    fontSize: 16,
    color: '#6C3CE9',
    textAlign: 'center',
    marginVertical: 8,
  },

  logicQuestion: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#32146D',
    textAlign: 'center',
    lineHeight: 30,
    marginVertical: 15,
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