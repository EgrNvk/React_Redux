import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { addOxygen, spendOxygen, addEnergy, spendEnergy, buyFood, sellFood } from '../../slices/stationSlice'
import './ResourcePanel.css'

function ResourcePanel() {
  const dispatch = useAppDispatch()
  const { oxygen, energy, food, credits } = useAppSelector((state) => state.station)

  return (
    <div className="panel">
      <h2>Ресурси</h2>
      <div className="resource-row">
        <p>Кисень: {oxygen}</p>
        <button onClick={() => dispatch(addOxygen())}>Поповнити кисень (+20)</button>
        <button onClick={() => dispatch(spendOxygen())}>Витратити кисень (−10)</button>
      </div>
      <div className="resource-row">
        <p>Енергія: {energy}</p>
        <button onClick={() => dispatch(addEnergy())}>Поповнити енергію (+30)</button>
        <button onClick={() => dispatch(spendEnergy())}>Витратити енергію (−20)</button>
      </div>
      <div className="resource-row">
        <p>Їжа: {food}</p>
        <button onClick={() => dispatch(buyFood())}>Купити їжу (−50 кредитів, +30 їжі)</button>
        <button onClick={() => dispatch(sellFood())}>Продати їжу (+20 кредитів, −10 їжі)</button>
      </div>
      <div className="resource-row">
        <p>Кредити: {credits}</p>
      </div>
    </div>
  )
}

export default ResourcePanel