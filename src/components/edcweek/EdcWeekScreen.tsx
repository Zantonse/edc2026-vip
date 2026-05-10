import { SectionHeader } from '../SectionHeader'
import { EDC_WEEK, SKYDECK } from '../../data/edcweek'
import iconEdcweek from '../../assets/icons/icon-edcweek.png'

interface Props { onBack: () => void }

export function EdcWeekScreen({ onBack }: Props) {
  return (
    <div className="pb-8">
      <SectionHeader onBack={onBack} icon={iconEdcweek} title="EDC WEEK" />
      <div className="px-4 mt-4">
        <p className="text-gold text-sm font-bold tracking-widest uppercase mb-1">{EDC_WEEK.dates}</p>
        <p className="text-white/70 text-sm leading-relaxed mb-6">{EDC_WEEK.description}</p>
        <h3 className="text-white font-bold text-base mb-3 tracking-wide uppercase">Club Venues</h3>
        <div className="flex flex-col gap-3 mb-6">
          {EDC_WEEK.venues.map((v) => (
            <div key={v.name} className="bg-bg-surface border border-white/10 rounded-xl p-4">
              <p className="text-gold font-bold mb-1">{v.name}</p>
              <p className="text-white/60 text-sm">{v.description}</p>
            </div>
          ))}
        </div>
        <div className="bg-gold/10 border border-gold/40 rounded-2xl p-4">
          <p className="text-gold font-bold text-base mb-1">{SKYDECK.name}</p>
          <p className="text-white/50 text-xs uppercase tracking-widest mb-3">{SKYDECK.subtitle}</p>
          <p className="text-white/70 text-sm leading-relaxed mb-3">{SKYDECK.description}</p>
          <ul className="flex flex-col gap-2">
            {SKYDECK.details.map((d, i) => (
              <li key={i} className="text-white/70 text-sm flex gap-2">
                <span className="text-gold mt-0.5">★</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
