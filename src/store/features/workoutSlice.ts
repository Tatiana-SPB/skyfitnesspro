import { courseType } from '@/sharedTypes/sharedTypes';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type initialStateType = {
  currentCourse: courseType | null;
};

const initialState: initialStateType = {
  currentCourse: null,
};

export const workoutSlice = createSlice({
  name: 'workouts',
  initialState,
  reducers: {
    setCurrentTrack: (state, action: PayloadAction<courseType>) => {
      state.currentCourse = action.payload;
    },
  },
});

export const { setCurrentTrack } = workoutSlice.actions;
export const workoutSliceReducer = workoutSlice.reducer;
