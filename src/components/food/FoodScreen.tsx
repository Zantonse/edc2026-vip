import { SectionHeader } from '../SectionHeader'
import { SALVAGE_CITY, VENDORS } from '../../data/food'
import { useStorage } from '../../hooks/useStorage'
import iconFood from '../../assets/icons/icon-food.png'

interface FoodScreenProps {
  onBack: () => void
}

export function FoodScreen({ onBack }: FoodScreenProps) {
  const [tried, setTried] = useStorage<string[]>('edc_vendors_tried', [])

  const toggleVendor = (id: string) => {
    setTried(tried.includes(id) ? tried.filter((v) => v !== id) : [...tried, id])
  }

  return (
    <div className="pb-8">
      <SectionHeader onBack={onBack} icon={iconFood} title="FOOD & DRINKS" />

      {/* Salvage City featured card */}
      <div className="px-4 mt-4">
        <div className="bg-gradient-to-br from-gold/[0.12] to-amber/[0.05] border border-gold/35 rounded-2xl p-4 shadow-glow-gold">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h2 className="text-gold font-black text-base tracking-wide leading-tight">
              {SALVAGE_CITY.title}
            </h2>
            <span className="shrink-0 bg-gold/20 border border-gold/40 text-gold text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded-full">
              {SALVAGE_CITY.price}
            </span>
          </div>
          <p className="text-white/40 text-[10px] tracking-widest uppercase mb-2">{SALVAGE_CITY.subtitle}</p>
          <p className="text-[10px] text-gold/60 font-semibold mb-2">{SALVAGE_CITY.chef}</p>
          {/* Sold out warning */}
          <div className="mb-3 bg-amber/[0.12] border border-amber/30 rounded-xl px-3 py-2">
            <p className="text-[11px] text-amber leading-relaxed">⚠️ {SALVAGE_CITY.availability}</p>
          </div>
          <p className="text-white/50 text-[10px] italic mb-3">{SALVAGE_CITY.bookingNote}</p>
          <p className="text-white/70 text-sm leading-relaxed mb-3">{SALVAGE_CITY.description}</p>
          <p className="text-white/50 text-xs italic leading-relaxed mb-4">{SALVAGE_CITY.performance}</p>

          <div className="border-t border-gold/15 pt-3">
            <p className="text-[9px] text-gold/50 tracking-widest uppercase font-bold mb-2">5-COURSE MENU</p>
            <div className="flex flex-col gap-2">
              {SALVAGE_CITY.courses.map((course) => (
                <div key={course.name} className="flex gap-2">
                  <span className="text-gold/40 text-xs mt-0.5 shrink-0">◆</span>
                  <div>
                    <p className="text-white/80 text-xs font-semibold">{course.name}</p>
                    <p className="text-white/40 text-[11px]">{course.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* VIP Vendors */}
      <div className="px-4 mt-6">
        <h3 className="text-[9px] text-white/40 tracking-[0.3em] uppercase font-bold mb-3">VIP VENDORS</h3>
        <div className="flex flex-col gap-3">
          {VENDORS.map((vendor) => {
            const isTried = tried.includes(vendor.id)
            return (
              <div
                key={vendor.id}
                className={[
                  'rounded-2xl p-4 border transition-all duration-200',
                  isTried ? 'bg-gold/[0.08] border-gold/25' : 'bg-bg-surface border-white/[0.08]',
                ].join(' ')}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <p className={`font-bold text-sm ${isTried ? 'text-gold' : 'text-white'}`}>
                      {vendor.name}
                    </p>
                    <p className="text-white/40 text-[10px] mt-0.5 tracking-wide">📍 {vendor.location}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {vendor.items.map((item) => (
                        <span
                          key={item}
                          className="bg-white/[0.06] border border-white/10 text-white/50 text-[9px] px-2 py-0.5 rounded-full"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <p className="text-white/45 text-xs italic mt-2 leading-relaxed">{vendor.note}</p>
                  </div>

                  <button
                    onClick={() => toggleVendor(vendor.id)}
                    aria-label={`mark ${vendor.name} as tried`}
                    className={[
                      'shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-200 active:scale-90',
                      isTried
                        ? 'bg-gold border-gold text-[#0d0618]'
                        : 'bg-transparent border-white/20 text-white/20',
                    ].join(' ')}
                  >
                    {isTried ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
