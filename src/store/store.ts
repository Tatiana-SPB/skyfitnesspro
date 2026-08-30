import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { authSliceReducer } from '@/store/features/authSlice';
import { workoutSliceReducer } from './features/workoutSlice';

export const makeStore = () => {
  return configureStore({
    reducer: combineReducers({
      workouts: workoutSliceReducer,
      auth: authSliceReducer,
    }),
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = <TResult>(
  selector: (state: RootState) => TResult,
) => useSelector(selector);
