import { createSlice } from '@reduxjs/toolkit'
import type { Mission } from '../types/mission'

const initialState: Mission[] = [
  {
    id: 1,
    title: 'Доставка вантажу на МКС',
    description: 'Доставити припаси та обладнання екіпажу МКС',
    cost: 300,
    reward: 700,
    status: 'available',
  },
  {
    id: 2,
    title: 'Висадка на Місяць',
    description: 'Здійснити посадку та зібрати зразки ґрунту',
    cost: 800,
    reward: 2000,
    status: 'available',
  },
]

const missionsSlice = createSlice({
  name: 'missions',
  initialState,
  reducers: {},
})

export default missionsSlice.reducer