import { useAppSelector } from '../hooks/redux'

function CrewList() {
  const crew = useAppSelector((state) => state.crew)

  return (
    <div className="panel">
      <h2>Екіпаж</h2>
      {crew.map((member) => (
        <div className="resource-row" key={member.id}>
          <p>{member.name}</p>
          <p>{member.profession}</p>
          <p>Здоров'я: {member.health}</p>
        </div>
      ))}
    </div>
  )
}

export default CrewList