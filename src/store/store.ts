import { configureStore } from '@reduxjs/toolkit'
import stationReducer from '../slices/stationSlice'
import crewReducer from '../slices/crewSlice'
import missionsReducer from '../slices/missionsSlice'

export const store = configureStore({
  reducer: {
    station: stationReducer,
    crew: crewReducer,
    missions: missionsReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch