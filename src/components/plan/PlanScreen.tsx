import { SectionHeader } from '../SectionHeader'
import { TIMELINE, NIGHT_DATES } from '../../data/plan'
import iconPlan from '../../assets/icons/icon-plan.png'

interface PlanScreenProps {
  onBack: () => void
  night: 1 | 2 | 3
  onNightChange: (n: 1 | 2 | 3) => void
}

export function PlanScreen({ onBack, night, onNightChange }: PlanScreenProps) {
  return (
    <div className="pb-8">
      <SectionHeader onBack={onBack} icon={iconPlan} title="TONIGHT'S PLAN" />

      {/* Night selector */}
      <div className="px-4 pb-4 flex gap-2">
        {([1, 2, 3] as const).map((n) => (
          <button
            key={n}
            onClick={() => onNightChange(n)}
            className={[
              'flex-1 py-2 px-1 rounded-full text-[10px] font-bold tracking-[0.15em] uppercase transition-all duration-200 active:scale-95',
              night === n
                ? 'bg-gold text-[#0d0618] shadow-glow-gold'
                : 'border border-gold/25 text-white/35 hover:border-gold/50 hover:text-white/55',
            ].join(' ')}
          >
            {n} · {NIGHT_DATES[n]}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="px-4 relative">
        {/* Vertical dotted line */}
        <div
          className="absolute left-[2.35rem] top-0 bottom-0 w-px"
          style={{ background: 'repeating-linear-gradient(to bottom, rgba(255,210,0,0.25) 0px, rgba(255,210,0,0.25) 4px, transparent 4px, transparent 10px)' }}
        />

        <div className="flex flex-col gap-4">
          {TIMELINE.map((entry, i) => (
            <div
              key={i}
              className={[
                'relative pl-12 rounded-2xl p-4 pr-4',
                entry.highlight
                  ? 'bg-gradient-to-br from-gold/[0.1] to-amber/[0.04] border border-gold/35'
                  : 'bg-bg-surface border border-white/[0.07]',
              ].join(' ')}
            >
              {/* Timeline dot */}
              <div
                className={[
                  'absolute left-[1.75rem] top-[1.25rem] w-2.5 h-2.5 rounded-full -translate-x-1/2 border-2',
                  entry.highlight
                    ? 'bg-gold border-gold shadow-glow-gold'
                    : 'bg-bg-elevated border-white/30',
                ].join(' ')}
              />

              <div className="mb-1">
                <span className={`text-[10px] font-bold tracking-widest uppercase ${entry.highlight ? 'text-gold' : 'text-white/40'}`}>
                  {entry.timeRange}
                </span>
              </div>

              <p className="text-sm font-bold text-white tracking-wide leading-tight">
                {entry.title}
              </p>
              <p className={`text-[11px] font-semibold mt-0.5 ${entry.highlight ? 'text-gold/70' : 'text-white/40'}`}>
                {entry.subtitle}
              </p>

              <div className="flex items-start gap-1 mt-1.5">
                <span className="text-white/25 text-[10px] mt-0.5">📍</span>
                <p className="text-[11px] text-white/35 leading-relaxed">
                  {entry.location}
                </p>
              </div>

              <div className={[
                'mt-2 rounded-xl px-3 py-2',
                entry.highlight ? 'bg-gold/[0.08] border border-gold/20' : 'bg-white/[0.04]',
              ].join(' ')}>
                <p className={`text-[11px] leading-relaxed italic ${entry.highlight ? 'text-gold/80' : 'text-white/50'}`}>
                  {entry.tip}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
