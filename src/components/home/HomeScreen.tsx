import type { View } from '../../App'

interface Props {
  onNavigate: (v: View) => void
  night: 1 | 2 | 3
  onNightChange: (n: 1 | 2 | 3) => void
  cardsCollected: number
}

export function HomeScreen({ onNavigate, night, onNightChange, cardsCollected }: Props) {
  return <div className="p-4 text-white">Home — coming soon (night {night}, {cardsCollected}/8 cards)</div>
}
