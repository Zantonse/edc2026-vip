import { SectionHeader } from '../SectionHeader'
import { HOTEL_EDC, CAMP_EDC } from '../../data/hotel'
import iconHotel from '../../assets/icons/icon-hotel.png'

interface Props { onBack: () => void }

export function HotelScreen({ onBack }: Props) {
  return (
    <div className="pb-8">
      <SectionHeader onBack={onBack} icon={iconHotel} title="HOTEL & CAMP" />
      <div className="px-4 mt-4 flex flex-col gap-6">
        <section>
          <h2 className="text-gold font-bold text-lg tracking-wide mb-1">{HOTEL_EDC.name}</h2>
          <p className="text-white/50 text-xs tracking-widest uppercase mb-4">{HOTEL_EDC.subtitle}</p>
          <div className="flex flex-col gap-3">
            {HOTEL_EDC.perks.map((perk) => (
              <div key={perk.title} className="bg-bg-surface border border-white/10 rounded-xl p-3">
                <p className="text-white font-semibold text-sm mb-1">{perk.title}</p>
                <p className="text-white/60 text-sm">{perk.description}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-gold font-bold text-lg tracking-wide mb-1">{CAMP_EDC.name}</h2>
          <p className="text-white/50 text-xs tracking-widest uppercase mb-4">{CAMP_EDC.subtitle}</p>
          <div className="flex flex-col gap-3">
            {CAMP_EDC.perks.map((perk) => (
              <div key={perk.title} className="bg-bg-surface border border-white/10 rounded-xl p-3">
                <p className="text-white font-semibold text-sm mb-1">{perk.title}</p>
                <p className="text-white/60 text-sm">{perk.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
