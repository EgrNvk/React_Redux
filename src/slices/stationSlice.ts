import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { StationState } from '../types/station'

const initialState: StationState = {
  oxygen: 100,
  energy: 150,
  food: 80,
  credits: 500,
}

const stationSlice = createSlice({
  name: 'station',
  initialState,
  reducers: {
    addOxygen: (state) => {
      state.oxygen += 20
    },
    spendOxygen: (state) => {
      state.oxygen -= 10
    },
    addEnergy: (state) => {
      state.energy += 30
    },
    spendEnergy: (state) => {
      state.energy -= 20
    },
    buyFood: (state) => {
      state.credits -= 50
      state.food += 30
    },
    sellFood: (state) => {
      state.credits += 20
      state.food -= 10
    },
    spendCredits: (state, action: PayloadAction<number>) => {
      state.credits -= action.payload
    },
    addCredits: (state, action: PayloadAction<number>) => {
      state.credits += action.payload
    },
  },
})

export const { addOxygen, spendOxygen, addEnergy, spendEnergy, buyFood, sellFood, spendCredits, addCredits } = stationSlice.actions

export default stationSlice.reducer