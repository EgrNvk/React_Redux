import { useState } from 'react'
import { useAppSelector } from '../../hooks/redux'
import AddCrewModal from '../AddCrew/AddCrew'
import './CrewList.css'

function CrewList() {
  const crew = useAppSelector((state) => state.crew)
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="panel">
      <h2>Екіпаж</h2>
      <button onClick={() => setIsModalOpen(true)}>Додати члена екіпажу</button>
      {crew.map((member) => (
        <div className="crew-row" key={member.id}>
          <p>{member.name}</p>
          <p>{member.profession}</p>
          <p>Здоров'я: {member.health}</p>
        </div>
      ))}
      {isModalOpen && <AddCrewModal onClose={() => setIsModalOpen(false)} />}
    </div>
  )
}

export default CrewList