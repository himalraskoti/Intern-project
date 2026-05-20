import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '../../services/api'

export type User = {
  _id: string
  name: string
  email: string
  isAdmin: boolean
  token: string
}

type AuthState = {
  user: User | null
  loading: boolean
  error: string | null
}

const getStoredUser = (): User | null => {
  const raw = localStorage.getItem('shopease_user')
  return raw ? (JSON.parse(raw) as User) : null
}

const initialState: AuthState = {
  user: getStoredUser(),
  loading: false,
  error: null,
}

export const registerUser = createAsyncThunk(
  'auth/register',
  async (payload: { name: string; email: string; password: string }, thunkAPI) => {
    try {
      const { data } = await api.post<User>('/api/auth/register', payload)
      return data
    } catch (e: any) {
      return thunkAPI.rejectWithValue(e?.response?.data?.message || 'Registration failed')
    }
  }
)

export const loginUser = createAsyncThunk(
  'auth/login',
  async (payload: { email: string; password: string }, thunkAPI) => {
    try {
      const { data } = await api.post<User>('/api/auth/login', payload)
      return data
    } catch (e: any) {
      return thunkAPI.rejectWithValue(e?.response?.data?.message || 'Login failed')
    }
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null
      localStorage.removeItem('shopease_user')
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (s) => {
        s.loading = true
        s.error = null
      })
      .addCase(registerUser.fulfilled, (s, a) => {
        s.loading = false
        s.user = a.payload
        localStorage.setItem('shopease_user', JSON.stringify(a.payload))
      })
      .addCase(registerUser.rejected, (s, a) => {
        s.loading = false
        s.error = (a.payload as string) || 'Registration failed'
      })
      .addCase(loginUser.pending, (s) => {
        s.loading = true
        s.error = null
      })
      .addCase(loginUser.fulfilled, (s, a) => {
        s.loading = false
        s.user = a.payload
        localStorage.setItem('shopease_user', JSON.stringify(a.payload))
      })
      .addCase(loginUser.rejected, (s, a) => {
        s.loading = false
        s.error = (a.payload as string) || 'Login failed'
      })
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer

