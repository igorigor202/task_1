import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchUsersEstimates } from '../api/fetchUsersEstimates'
import type { UserWithEstimates } from '@/entities/user-estimates'

export const fetchUsersEstimatesThunk = createAsyncThunk<
  UserWithEstimates[],
  void,
  { rejectValue: string }
>('usersEstimates/fetch', async (_, { rejectWithValue }) => {
  try {
    return await fetchUsersEstimates()
  } catch (err) {
    return rejectWithValue(err instanceof Error ? err.message : 'Ошибка загрузки')
  }
})

interface UsersEstimatesState {
  data: UserWithEstimates[]
  loading: boolean
  error: string | null
}

const initialState: UsersEstimatesState = {
  data: [],
  loading: false,
  error: null,
}

export const usersEstimatesSlice = createSlice({
  name: 'usersEstimates',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsersEstimatesThunk.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUsersEstimatesThunk.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
        state.error = null
      })
      .addCase(fetchUsersEstimatesThunk.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload ?? 'Неизвестная ошибка'
      })
  },
})

export const { clearError } = usersEstimatesSlice.actions
