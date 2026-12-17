import { createSlice } from '@reduxjs/toolkit'
import type { CrewMember } from '../types/crew'

const initialState: CrewMember[] = [
  { id: 1, name: 'Руслан', profession: 'командир', health: 100 },
  { id: 2, name: 'Єгор', profession: 'пілот', health: 80 },
  { id: 3, name: 'Богдан', profession: 'штурман', health: 70 },
]

const crewSlice = createSlice({
  name: 'crew',
  initialState,
  reducers: {},
})

export default crewSlice.reducer