import { useAppSelector } from './hooks/redux'

function App() {
  const { oxygen, energy, food, credits } = useAppSelector((state) => state.station)

  return (
    <div>
      <p>Кисень: {oxygen}</p>
      <p>Енергія: {energy}</p>
      <p>Їжа: {food}</p>
      <p>Кредити: {credits}</p>
    </div>
  )
}

export default App