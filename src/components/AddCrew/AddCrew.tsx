import { useState } from 'react'
import { useAppDispatch } from '../../hooks/redux'
import { addMember } from '../../slices/crewSlice'
import './AddCrew.css'

type AddCrewProps = {
  onClose: () => void
}

function AddCrew({ onClose }: AddCrewProps) {
  const dispatch = useAppDispatch()
  const [name, setName] = useState('')
  const [profession, setProfession] = useState('')

  const handleAdd = () => {
    if (!name.trim() || !profession.trim()) return

    dispatch(addMember({
      id: Date.now(),
      name: name.trim(),
      profession: profession.trim(),
      health: 100,
    }))
    onClose()
  }

  return (
    <div className="modal-overlay">
      <div className="panel modal">
        <h2>Новий член екіпажу</h2>
        <input
          placeholder="Ім'я"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Професія"
          value={profession}
          onChange={(e) => setProfession(e.target.value)}
        />
        <div className="modal-buttons">
          <button onClick={onClose}>Скасувати</button>
          <button onClick={handleAdd}>Додати</button>
        </div>
      </div>
    </div>
  )
}

export default AddCrew