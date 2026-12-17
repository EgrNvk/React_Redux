import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { finishMission, launchMission } from '../../store/thunks'
import type { MissionStatus } from '../../types/mission'
import './MissionList.css'

const statusLabels: Record<MissionStatus, string> = {
  available: 'Доступна',
  in_progress: 'Виконується',
  completed: 'Завершена',
}

function MissionList() {
  const dispatch = useAppDispatch()
  const [error, setError] = useState<string | null>(null)
  const missions = useAppSelector((state) => state.missions)

  return (
    <div className="panel">
      <h2>Місії</h2>
      <div className="mission-row mission-header">
        <p>Назва</p>
        <p>Опис</p>
        <p>Вартість</p>
        <p>Нагорода</p>
        <p>Статус</p>
        <p></p>
      </div>
      {missions.map((mission) => (
        <div className="mission-row" key={mission.id}>
          <p>{mission.title}</p>
          <p>{mission.description}</p>
          <p>{mission.cost}</p>
          <p>{mission.reward}</p>
          <p>{statusLabels[mission.status]}</p>
          {mission.status === 'available' && (
            <button onClick={() => setError(dispatch(launchMission(mission.id)))}>
              Запустити
            </button>
          )}
          {mission.status === 'in_progress' && (
            <button onClick={() => dispatch(finishMission(mission.id))}>
              Завершити
            </button>
          )}
          {mission.status === 'completed' && <span />}
        </div>
      ))}
      {error && <p className="mission-error">{error}</p>}
    </div>
  )
}

export default MissionList