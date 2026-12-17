import { useAppSelector } from '../../hooks/redux'
import './CrewList.css'

function CrewList() {
  const crew = useAppSelector((state) => state.crew)

  return (
    <div className="panel">
      <h2>Екіпаж ({crew.length})</h2>
      <div className="crew-row crew-header">
        <p>Ім'я</p>
        <p>Професія</p>
        <p>Здоров'я</p>
      </div>
      {crew.map((member) => (
        <div className="crew-row" key={member.id}>
          <p>{member.name}</p>
          <p>{member.profession}</p>
          <p>{member.health}</p>
        </div>
      ))}
    </div>
  )
}

export default CrewList