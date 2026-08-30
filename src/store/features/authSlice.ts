import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type initialStateType = {
  email: string;
  access: string;
  refresh: string;
  isInitialized: boolean;
  error: string | null;
  isAuthenticated: boolean;
};

const initialState: initialStateType = {
  email: '',
  access: '',
  refresh: '',
  isInitialized: false,
  error: '',
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'authSlice',
  initialState,
  reducers: {
    setAuthSuccess: (
      state,
      action: PayloadAction<{ email: string; token: string }>,
    ) => {
      state.email = action.payload.email;
      state.access = action.payload.token;
      state.isAuthenticated = true;
      state.error = null;

      // Сохраняем в localStorage для восстановления после перезагрузки
      localStorage.setItem('auth_email', action.payload.email);
      localStorage.setItem('auth_token', action.payload.token);
    },
    clearUser: (state) => {
      state.email = '';
      state.access = '';
      state.refresh = '';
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

export const { setAuthSuccess, clearUser, setError } = authSlice.actions;

export const authSliceReducer = authSlice.reducer;
