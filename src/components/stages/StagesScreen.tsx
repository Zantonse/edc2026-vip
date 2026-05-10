import { useState } from 'react'
import { SectionHeader } from '../SectionHeader'
import { STAGES, VIP_TIER_LABEL } from '../../data/stages'
import type { Stage } from '../../data/stages'
import iconStages from '../../assets/icons/icon-stages.png'

interface StagesScreenProps {
  onBack: () => void
}

export function StagesScreen({ onBack }: StagesScreenProps) {
  const [activeId, setActiveId] = useState<Stage['id']>('kinetic')
  const stage = STAGES.find((s) => s.id === activeId)!

  return (
    <div className="pb-8">
      <SectionHeader onBack={onBack} icon={iconStages} title="STAGES" />

      {/* Scrollable tab strip */}
      <div className="pb-4 overflow-x-auto">
        <div className="flex gap-2 px-4 min-w-max">
          {STAGES.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveId(s.id)}
              className={[
                'py-2 px-3 rounded-full text-[10px] font-bold tracking-[0.12em] uppercase transition-all duration-200 active:scale-95 whitespace-nowrap',
                activeId === s.id
                  ? 'bg-gold text-[#0d0618] shadow-glow-gold'
                  : 'border border-gold/25 text-white/40 hover:border-gold/50 hover:text-white/60',
              ].join(' ')}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* Stage content */}
      <div className="px-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h2 className="text-xl font-black text-gold tracking-wide leading-tight">{stage.name}</h2>
          <span className={[
            'shrink-0 text-[9px] font-bold tracking-wider uppercase px-2 py-1 rounded-full border mt-0.5',
            stage.vipTier === 'full'
              ? 'bg-gold/20 border-gold/40 text-gold'
              : stage.vipTier === 'lounge'
              ? 'bg-amber/15 border-amber/35 text-amber'
              : 'bg-white/[0.06] border-white/15 text-white/45',
          ].join(' ')}>
            {VIP_TIER_LABEL[stage.vipTier]}
          </span>
        </div>
        <p className="text-xs text-white/40 tracking-widest uppercase mb-5">{stage.subtitle}</p>

        <div className="flex flex-col gap-4">
          {stage.features.map((feature, i) => (
            <div key={i} className="bg-bg-surface border border-white/[0.08] rounded-2xl p-4">
              <p className="text-sm font-bold text-white mb-2">{feature.title}</p>
              <p className="text-sm text-white/60 leading-relaxed">{feature.description}</p>
              {feature.tip && (
                <div className="mt-3 bg-gold/[0.08] border border-gold/20 rounded-xl px-3 py-2">
                  <p className="text-xs text-gold/80 leading-relaxed">⚡ {feature.tip}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
