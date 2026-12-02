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
  MemoryChallenge: { difficulty: string };
};

type Props = NativeStackScreenProps<
  RootStackParamList,
  'MemoryChallenge'
>;

type MemoryQuestion = {
  title: string;
  sequence: string;
  options: string[];
  answer: string;
  points: number;
};


export default function MemoryChallengeScreen({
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

  const [showSequence, setShowSequence] = useState(true);


  // SEQUENCE DISPLAY TIME
  const revealTime =
    difficulty === 'Easy' ? 5000 :
    difficulty === 'Medium' ? 4000 :
    3000;


  // RESET SCORE
  useEffect(() => {

    dispatch(resetScore());

  }, [difficulty, dispatch]);


  // HARDCODED MEMORY QUESTIONS
  const hardcodedQuestions: Record<DifficultyLevel, MemoryQuestion[]> = {

    Easy: [
      {
        title: 'Remember the Numbers',
        sequence: '3 - 8 - 1',
        options: ['381', '318', '831', '183'],
        answer: '381',
        points: 10,
      },
      {
        title: 'Remember the Numbers',
        sequence: '5 - 2 - 9',
        options: ['529', '592', '259', '925'],
        answer: '529',
        points: 10,
      },
      {
        title: 'Remember the Numbers',
        sequence: '7 - 4 - 6',
        options: ['746', '764', '476', '647'],
        answer: '746',
        points: 10,
      },
    ],

    Medium: [
      {
        title: 'Remember the Numbers',
        sequence: '4 - 9 - 2 - 7',
        options: ['4927', '4972', '4297', '7294'],
        answer: '4927',
        points: 20,
      },
      {
        title: 'Remember the Numbers',
        sequence: '8 - 3 - 6 - 1',
        options: ['8361', '8316', '8631', '1683'],
        answer: '8361',
        points: 20,
      },
      {
        title: 'Remember the Numbers',
        sequence: '2 - 5 - 9 - 4',
        options: ['2594', '2549', '2954', '4952'],
        answer: '2594',
        points: 20,
      },
    ],

    Hard: [
      {
        title: 'Remember the Numbers',
        sequence: '6 - 2 - 9 - 4 - 1',
        options: ['62941', '62491', '69241', '14926'],
        answer: '62941',
        points: 30,
      },
      {
        title: 'Remember the Numbers',
        sequence: '8 - 3 - 5 - 1 - 7',
        options: ['83517', '83157', '85317', '71538'],
        answer: '83517',
        points: 30,
      },
      {
        title: 'Remember the Numbers',
        sequence: '4 - 9 - 2 - 6 - 8',
        options: ['49268', '49628', '42968', '86294'],
        answer: '49268',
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
          'Memory',
          difficulty
        );

        if (isMounted) {
          setFirebaseQuestions(data);
        }

      } catch (error) {

        console.error('Error loading Memory questions:', error);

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

  const firebaseFormattedQuestions: MemoryQuestion[] =
    firebaseQuestions.map((challenge) => ({
      title: challenge.title,
      sequence: challenge.question,
      options: challenge.options.map(String),
      answer: String(challenge.correctAnswer),
      points: challenge.points,
    }));

  const allQuestions: MemoryQuestion[] = [
    ...localQuestions,
    ...firebaseFormattedQuestions,
  ];

  const currentQuestion = allQuestions[questionNumber - 1];


  // RESET SEQUENCE DISPLAY FOR EACH QUESTION
  useEffect(() => {

    if (loading || gameOver || !currentQuestion) return;

    setShowSequence(true);

    const timeout = setTimeout(() => {
      setShowSequence(false);
    }, revealTime);

    return () => clearTimeout(timeout);

  }, [questionNumber, loading, gameOver, revealTime]);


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
      showSequence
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

    setShowSequence(true);

    setGameOver(false);

  };


  // NEXT LEVEL
  const handleNextLevel = () => {

    const nextDifficulty =
      difficulty === 'Easy' ? 'Medium' :
      difficulty === 'Medium' ? 'Hard' : null;

    if (nextDifficulty) {

      navigation.replace('MemoryChallenge', {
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
          Loading Memory Challenges...
        </Text>

      </View>
    );

  }


  // MAIN SCREEN
  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Memory Challenge 🧠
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

            {showSequence ? (

              <>
                <Text style={styles.instruction}>
                  Memorize this sequence!
                </Text>

                <Text style={styles.sequence}>
                  {currentQuestion.sequence}
                </Text>

                <Text style={styles.instruction}>
                  Remember the numbers...
                </Text>
              </>

            ) : (

              <>
                <Text style={styles.instruction}>
                  What was the correct sequence?
                </Text>

                <Text style={styles.hiddenText}>
                  ? ? ? ?
                </Text>
              </>

            )}

          </View>


          {!showSequence && currentQuestion.options.map((option, index) => (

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

  sequence: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#32146D',
    textAlign: 'center',
    marginVertical: 15,
  },

  hiddenText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#32146D',
    textAlign: 'center',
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