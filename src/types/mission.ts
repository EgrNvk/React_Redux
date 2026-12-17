export type MissionStatus = 'available' | 'in_progress' | 'completed'

export type Mission = {
  id: number
  title: string
  description: string
  cost: number
  reward: number
  status: MissionStatus
}