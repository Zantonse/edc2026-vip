import { SectionHeader } from '../SectionHeader'
import { AMENITIES } from '../../data/amenities'
import iconAmenities from '../../assets/icons/icon-amenities.png'

interface Props { onBack: () => void }

export function AmenitiesScreen({ onBack }: Props) {
  return (
    <div className="pb-8">
      <SectionHeader onBack={onBack} icon={iconAmenities} title="AMENITIES" />
      <div className="px-4 mt-4 flex flex-col gap-4">
        {AMENITIES.map((item) => (
          <div key={item.title} className="bg-bg-surface border border-white/10 rounded-2xl p-4">
            <h3 className="text-white font-bold text-base mb-2">{item.title}</h3>
            <p className="text-white/70 text-sm leading-relaxed mb-3">{item.description}</p>
            <div className="bg-gold/10 border border-gold/30 rounded-xl p-3">
              <p className="text-gold text-xs leading-relaxed">⚡ {item.tip}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
