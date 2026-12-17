import { configureStore } from '@reduxjs/toolkit'
import stationReducer from '../slices/stationSlice'
import crewReducer from '../slices/crewSlice'

export const store = configureStore({
  reducer: {
    station: stationReducer,
    crew: crewReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch