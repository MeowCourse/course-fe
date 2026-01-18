import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import { signIn, type SignInDto, type SignInResponse, type UserDto } from './auth.api';
import type { AxiosError } from 'axios';

export interface AuthState {
  user: UserDto | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  error: null,
};

// Helper function to decode JWT and get user data
function decodeToken(token: string): UserDto | null {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.user || null;
  } catch {
    return null;
  }
}

export const login = createAsyncThunk<SignInResponse['data'], SignInDto, { rejectValue: string }>(
  'auth/login',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await signIn(payload);
      return res;
    } catch (err: unknown) {
      const axiosErr = err as AxiosError<{ message?: string }>;
      const message = axiosErr.response?.data?.message ?? 'Đăng nhập thất bại';
      return rejectWithValue(message);
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.error = null;
      if (typeof window !== 'undefined') {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
      }
    },
    setCredentials(state, action: PayloadAction<{ token: string; user: UserDto }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    hydrate(state) {
      if (typeof window !== 'undefined') {
        const token = localStorage.getItem('accessToken');
        const userStr = localStorage.getItem('user');
        let user: UserDto | null = null;
        if (userStr) {
          try {
            user = JSON.parse(userStr) as UserDto;
          } catch {
            user = null;
          }
        }
        if (!user && token) {
          user = decodeToken(token);
        }
        if (token && user) {
          state.token = token;
          state.user = user;
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.accessToken;
        console.log('action.payload.accessToken', action.payload.accessToken);
        state.user = action.payload.user;
        if (typeof window !== 'undefined') {
          localStorage.setItem('accessToken', action.payload.accessToken);
          localStorage.setItem('user', JSON.stringify(action.payload.user));
        }
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Đăng nhập thất bại';
      });
  },
});

export const { logout, setCredentials, hydrate } = authSlice.actions;

export const selectAuth = (state: RootState) => state.auth;

export default authSlice.reducer;