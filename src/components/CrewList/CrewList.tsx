import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { removeMember, healUp, healDown } from '../../slices/crewSlice'
import AddCrewModal from '../AddCrew/AddCrew'
import './CrewList.css'

function CrewList() {
  const dispatch = useAppDispatch()
  const crew = useAppSelector((state) => state.crew)
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="panel">
      <h2>Екіпаж ({crew.length})</h2>
      <button onClick={() => setIsModalOpen(true)}>Додати члена екіпажу</button>
      {crew.map((member) => (
        <div className="crew-row" key={member.id}>
          <p>{member.name}</p>
          <p>{member.profession}</p>
          <p>Здоров'я: {member.health}</p>
          <button onClick={() => dispatch(healUp(member.id))}>+10</button>
          <button onClick={() => dispatch(healDown(member.id))}>−10</button>
          <button onClick={() => dispatch(removeMember(member.id))}>Звільнити</button>
        </div>
      ))}
      {isModalOpen && <AddCrewModal onClose={() => setIsModalOpen(false)} />}
    </div>
  )
}

export default CrewList