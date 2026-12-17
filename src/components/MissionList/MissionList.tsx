import { useAppSelector } from '../../hooks/redux'
import type { MissionStatus } from '../../types/mission'
import './MissionList.css'

const statusLabels: Record<MissionStatus, string> = {
  available: 'Доступна',
  in_progress: 'Виконується',
  completed: 'Завершена',
}

function MissionList() {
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
      </div>
      {missions.map((mission) => (
        <div className="mission-row" key={mission.id}>
          <p>{mission.title}</p>
          <p>{mission.description}</p>
          <p>{mission.cost}</p>
          <p>{mission.reward}</p>
          <p>{statusLabels[mission.status]}</p>
        </div>
      ))}
    </div>
  )
}

export default MissionList