import { configureStore } from '@reduxjs/toolkit'
import { usersEstimatesSlice } from '@/features/users-estimates'

export const store = configureStore({
  reducer: {
    [usersEstimatesSlice.name]: usersEstimatesSlice.reducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
