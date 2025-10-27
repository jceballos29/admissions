import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { User, LoginResponse } from './types'
import * as authService from './services'
import { AxiosError } from 'axios'

interface AuthState {
  token: string | null
  user: User | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialToken = (() => {
  try {
    return localStorage.getItem('auth_token')
  } catch {
    return null
  }
})()

const initialState: AuthState = {
  token: initialToken,
  user: null,
  status: 'loading',
  error: null,
}

export const login = createAsyncThunk('/auth/login', async (payload: { email: string; password: string }, thunkAPI) => {
  try {
    const data: LoginResponse = await authService.loginRequest(payload)
    return data
  } catch (err) {
    if (err instanceof AxiosError) {
      return thunkAPI.rejectWithValue(err?.response?.data || err.message)
    }
    return thunkAPI.rejectWithValue('An unknown error occurred')
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ token: string; user: User }>) {
      state.token = action.payload.token
      state.user = action.payload.user
      state.status = 'succeeded'
      state.error = null
    },
    logout(state) {
      state.token = null
      state.user = null
      state.status = 'idle'
      state.error = null
      authService.logoutRequest()
    },
  },
  extraReducers(builder) {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<LoginResponse>) => {
        state.status = 'succeeded'
        state.token = action.payload.token
        state.user = action.payload.user
        state.error = null
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed'
        state.error = (action.payload as string) || 'Login failed'
      })
  },
})

export const { setCredentials, logout } = authSlice.actions

export default authSlice.reducer
