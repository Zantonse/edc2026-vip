import { useState } from 'react'
import { AppShell } from './components/AppShell'
import { HomeScreen } from './components/home/HomeScreen'
import { PlanScreen } from './components/plan/PlanScreen'
import { StagesScreen } from './components/stages/StagesScreen'
import { FoodScreen } from './components/food/FoodScreen'
import { CollectScreen } from './components/collect/CollectScreen'
import { AmenitiesScreen } from './components/amenities/AmenitiesScreen'
import { HotelScreen } from './components/hotel/HotelScreen'
import { EdcWeekScreen } from './components/edcweek/EdcWeekScreen'
import { TipsScreen } from './components/tips/TipsScreen'
import { useStorage } from './hooks/useStorage'

export type View = 'home' | 'plan' | 'stages' | 'food' | 'collect' | 'amenities' | 'hotel' | 'edcweek' | 'tips'

export default function App() {
  const [view, setView] = useState<View>('home')
  const [night, setNight] = useStorage<1 | 2 | 3>('edc_current_night', 1)
  const [cardsCollected] = useStorage<number[]>('edc_cards_collected', [])

  const goHome = () => setView('home')

  return (
    <AppShell>
      {view === 'home' && (
        <HomeScreen
          onNavigate={setView}
          night={night}
          onNightChange={setNight}
          cardsCollected={cardsCollected.length}
        />
      )}
      {view === 'plan' && <PlanScreen onBack={goHome} night={night} onNightChange={setNight} />}
      {view === 'stages' && <StagesScreen onBack={goHome} />}
      {view === 'food' && <FoodScreen onBack={goHome} />}
      {view === 'collect' && <CollectScreen onBack={goHome} />}
      {view === 'amenities' && <AmenitiesScreen onBack={goHome} />}
      {view === 'hotel' && <HotelScreen onBack={goHome} />}
      {view === 'edcweek' && <EdcWeekScreen onBack={goHome} />}
      {view === 'tips' && <TipsScreen onBack={goHome} />}
    </AppShell>
  )
}
