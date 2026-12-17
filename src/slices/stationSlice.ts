import { createSlice } from '@reduxjs/toolkit'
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
  reducers: {},
})

export default stationSlice.reducer