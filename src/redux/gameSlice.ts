//Redux ToolKit
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface GameState {
  score: number;
  selectedDifficulty: string;
  completedChallenges: number;
}

const initialState: GameState = {
  score: 0,
  selectedDifficulty: 'Easy',
  completedChallenges: 0,
};

const gameSlice = createSlice({
  name: 'game',
  initialState,

  reducers: {
    addScore: (state, action: PayloadAction<number>) => {
      state.score += action.payload;
    },

    resetScore: (state) => {
      state.score = 0;
    },

    setDifficulty: (state, action: PayloadAction<string>) => {
      state.selectedDifficulty = action.payload;
    },

    completeChallenge: (state) => {
      state.completedChallenges += 1;
    },
  },
});

export const {
  addScore,
  resetScore,
  setDifficulty,
  completeChallenge,
} = gameSlice.actions;

export default gameSlice.reducer;