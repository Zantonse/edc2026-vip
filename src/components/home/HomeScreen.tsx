import type { View } from '../../App'
import { NightHeader } from './NightHeader'
import { PrimaryCard } from './PrimaryCard'
import { SecondaryCard } from './SecondaryCard'
import iconPlan from '../../assets/icons/icon-plan.png'
import iconStages from '../../assets/icons/icon-stages.png'
import iconFood from '../../assets/icons/icon-food.png'
import iconCollect from '../../assets/icons/icon-collect.png'
import iconAmenities from '../../assets/icons/icon-amenities.png'
import iconHotel from '../../assets/icons/icon-hotel.png'
import iconEdcweek from '../../assets/icons/icon-edcweek.png'
import iconTips from '../../assets/icons/icon-tips.png'

interface HomeScreenProps {
  onNavigate: (v: View) => void
  night: 1 | 2 | 3
  onNightChange: (n: 1 | 2 | 3) => void
  cardsCollected: number
}

export function HomeScreen({ onNavigate, night, onNightChange, cardsCollected }: HomeScreenProps) {
  return (
    <div className="px-4 pt-2 pb-8">
      <NightHeader night={night} onNightChange={onNightChange} />

      <div className="grid grid-cols-2 gap-3">
        <PrimaryCard
          icon={iconPlan}
          title="Tonight's Plan"
          subtitle="7pm → 5:30am"
          featured
          onClick={() => onNavigate('plan')}
        />
        <PrimaryCard
          icon={iconStages}
          title="Stages"
          subtitle="3 VIP areas"
          onClick={() => onNavigate('stages')}
        />
        <PrimaryCard
          icon={iconFood}
          title="Food & Drinks"
          subtitle="Vendors + Supper Club"
          onClick={() => onNavigate('food')}
        />
        <PrimaryCard
          icon={iconCollect}
          title="Collect"
          subtitle="Trading cards"
          badge={`${cardsCollected}/8`}
          onClick={() => onNavigate('collect')}
        />
      </div>

      <div className="grid grid-cols-4 gap-2 mt-3">
        <SecondaryCard
          icon={iconAmenities}
          title="Amenities"
          onClick={() => onNavigate('amenities')}
        />
        <SecondaryCard
          icon={iconHotel}
          title="Hotel & Camp"
          onClick={() => onNavigate('hotel')}
        />
        <SecondaryCard
          icon={iconEdcweek}
          title="EDC Week"
          onClick={() => onNavigate('edcweek')}
        />
        <SecondaryCard
          icon={iconTips}
          title="Tips / PLUR"
          onClick={() => onNavigate('tips')}
        />
      </div>
    </div>
  )
}
