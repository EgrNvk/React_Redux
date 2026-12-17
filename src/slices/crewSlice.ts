import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { CrewMember } from '../types/crew'

const initialState: CrewMember[] = [
  { id: 1, name: 'Руслан', profession: 'командир', health: 100 },
  { id: 2, name: 'Єгор', profession: 'пілот', health: 80 },
  { id: 3, name: 'Богдан', profession: 'штурман', health: 70 },
]

const crewSlice = createSlice({
  name: 'crew',
  initialState,
  reducers: {
    addMember: (state, action: PayloadAction<CrewMember>) => {
      state.push(action.payload)
    },
    removeMember: (state, action: PayloadAction<number>) => {
      return state.filter((member) => member.id !== action.payload)
    },
    healUp: (state, action: PayloadAction<number>) => {
      const member = state.find((member) => member.id === action.payload)
      if (member) {
        member.health = Math.min(100, member.health + 10)
      }
    },
    healDown: (state, action: PayloadAction<number>) => {
      const member = state.find((member) => member.id === action.payload)
      if (member) {
        member.health = Math.max(0, member.health - 10)
      }
    },
  },
})

export const { addMember, removeMember, healUp, healDown } = crewSlice.actions

export default crewSlice.reducer