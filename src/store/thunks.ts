import type { ThunkAction, UnknownAction } from '@reduxjs/toolkit'
import { addCredits, spendCredits } from '../slices/stationSlice'
import { completeMission, startMission } from '../slices/missionsSlice'
import type { RootState } from './store'

export const launchMission = (id: number): ThunkAction<string | null, RootState, unknown, UnknownAction> => {
  return (dispatch, getState) => {
    const { station, missions } = getState()
    const mission = missions.find((mission) => mission.id === id)

    if (!mission || mission.status !== 'available') return null
    if (station.credits < mission.cost) return 'Не вистачає кредитів'

    dispatch(spendCredits(mission.cost))
    dispatch(startMission(id))
    return null
  }
}

export const finishMission = (id: number): ThunkAction<void, RootState, unknown, UnknownAction> => {
  return (dispatch, getState) => {
    const mission = getState().missions.find((mission) => mission.id === id)

    if (!mission || mission.status !== 'in_progress') return

    dispatch(addCredits(mission.reward))
    dispatch(completeMission(id))
  }
}