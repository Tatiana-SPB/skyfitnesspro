import { UserType } from '@/sharedTypes/sharedTypes';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type initialStateType = {
  user: UserType | null;
  email: string;
  token: string;
  userName: string;
  isInitialized: boolean;
  error: string | null;
  isAuthenticated: boolean;
};

const initialState: initialStateType = {
  user: null,
  email: '',
  token: '',
  userName: '',
  isInitialized: false,
  error: '',
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserType>) => {
      state.user = action.payload;
      localStorage.setItem('user', JSON.stringify(action.payload));
    },
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
      localStorage.setItem('token', action.payload);
    },
    setUserName: (state, action: PayloadAction<string>) => {
      state.userName = action.payload;
      localStorage.setItem('userName', action.payload);
    },
    setAuthSuccess: (
      state,
      action: PayloadAction<{ email: string; token: string }>,
    ) => {
      state.email = action.payload.email;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.error = null;
      localStorage.setItem('auth_email', action.payload.email);
      localStorage.setItem('auth_token', action.payload.token);
    },
    clearUser: (state) => {
      state.user = null;
      state.token = '';
      state.userName = '';
      state.email = '';
      state.error = '';
      state.isAuthenticated = false;
      localStorage.removeItem('auth_email');
      localStorage.removeItem('auth_token');
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setUser,
  setToken,
  setUserName,
  setAuthSuccess,
  clearUser,
  setError,
} = authSlice.actions;

export const authSliceReducer = authSlice.reducer;
