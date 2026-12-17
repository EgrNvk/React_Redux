import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { addOxygen, spendOxygen, addEnergy, spendEnergy, buyFood, sellFood } from '../../slices/stationSlice'
import { removeMember, healUp, healDown } from '../../slices/crewSlice'
import { finishMission, launchMission } from '../../store/thunks'
import AddCrew from '../AddCrew/AddCrew'
import './StationDashboard.css'

function StationDashboard() {
  const dispatch = useAppDispatch()
  const crew = useAppSelector((state) => state.crew)
  const missions = useAppSelector((state) => state.missions)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="dashboard">
      <div className="dashboard-section">
        <h2>Панель управління</h2>
        <div className="dashboard-row resource-actions">
          <button onClick={() => dispatch(addOxygen())}>Поповнити (+20)</button>
          <button onClick={() => dispatch(spendOxygen())}>Витратити (−10)</button>
        </div>
        <div className="dashboard-row resource-actions">
          <button onClick={() => dispatch(addEnergy())}>Поповнити (+30)</button>
          <button onClick={() => dispatch(spendEnergy())}>Витратити (−20)</button>
        </div>
        <div className="dashboard-row resource-actions">
          <button onClick={() => dispatch(buyFood())}>Купити (−50 кр., +30)</button>
          <button onClick={() => dispatch(sellFood())}>Продати (+20 кр., −10)</button>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Екіпаж</h2>
        <div className="dashboard-row">
          <button onClick={() => setIsModalOpen(true)}>Додати члена екіпажу</button>
        </div>
        {crew.map((member) => (
          <div className="dashboard-row crew-actions" key={member.id}>
            <button onClick={() => dispatch(healUp(member.id))}>+10</button>
            <button onClick={() => dispatch(healDown(member.id))}>−10</button>
            <button onClick={() => dispatch(removeMember(member.id))}>Звільнити</button>
          </div>
        ))}
      </div>

      <div className="dashboard-section">
        <h2>Місії</h2>
        <div className="dashboard-row" />
        {missions.map((mission) => (
          <div className="dashboard-row mission-actions" key={mission.id}>
            {mission.status === 'available' && (
              <button onClick={() => setError(dispatch(launchMission(mission.id)))}>
                Запустити
              </button>
            )}
            {mission.status === 'in_progress' && (
              <button
                onClick={() => {
                  dispatch(finishMission(mission.id))
                  setError(null)
                }}
              >
                Завершити
              </button>
            )}
          </div>
        ))}
        {error && <p className="dashboard-error">{error}</p>}
      </div>

      {isModalOpen && <AddCrew onClose={() => setIsModalOpen(false)} />}
    </div>
  )
}

export default StationDashboard