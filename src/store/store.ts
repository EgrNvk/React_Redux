import { combineReducers, configureStore } from '@reduxjs/toolkit'
import stationReducer from '../slices/stationSlice'
import crewReducer from '../slices/crewSlice'
import missionsReducer from '../slices/missionsSlice'
import { loadState, saveState } from './localStorage'

const rootReducer = combineReducers({
  station: stationReducer,
  crew: crewReducer,
  missions: missionsReducer,
})

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadState() as Partial<ReturnType<typeof rootReducer>> | undefined,
})

store.subscribe(() => {
  saveState(store.getState())
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch