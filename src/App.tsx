import ResourcePanel from './components/ResourcePanel/ResourcePanel'
import CrewList from './components/CrewList/CrewList'
import MissionList from './components/MissionList/MissionList'
import StationDashboard from './components/StationDashboard/StationDashboard'
import './App.css'

function App() {
  return (
    <div className="layout">
      <ResourcePanel />
      <CrewList />
      <MissionList />
      <StationDashboard />
    </div>
  )
}

export default App