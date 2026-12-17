import { useAppSelector } from '../../hooks/redux'
import './ResourcePanel.css'

function ResourcePanel() {
  const { oxygen, energy, food, credits } = useAppSelector((state) => state.station)

  return (
    <div className="panel">
      <h2>Ресурси</h2>
      <div className="resource-row">
        <p>Кисень: {oxygen}</p>
      </div>
      <div className="resource-row">
        <p>Енергія: {energy}</p>
      </div>
      <div className="resource-row">
        <p>Їжа: {food}</p>
      </div>
      <div className="resource-row">
        <p>Кредити: {credits}</p>
      </div>
    </div>
  )
}

export default ResourcePanel