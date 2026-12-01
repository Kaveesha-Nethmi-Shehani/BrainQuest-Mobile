export type ChallengeType = 'Math' | 'Memory' | 'Logic';

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export interface BrainChallenge {
  id?: string;

  title: string;

  type: ChallengeType;

  difficulty: DifficultyLevel;

  question: string;

  options: string[];

  correctAnswer: string;

  points: number;

  isActive: boolean;
}