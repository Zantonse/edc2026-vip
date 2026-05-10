import { SectionHeader } from '../SectionHeader'
import { TRADING_CARDS, CARD_TIPS } from '../../data/cards'
import { useStorage } from '../../hooks/useStorage'
import iconCollect from '../../assets/icons/icon-collect.png'

interface CollectScreenProps {
  onBack: () => void
}

export function CollectScreen({ onBack }: CollectScreenProps) {
  const [collected, setCollected] = useStorage<number[]>('edc_cards_collected', [])

  const toggleCard = (id: number) => {
    setCollected(collected.includes(id) ? collected.filter((c) => c !== id) : [...collected, id])
  }

  const progress = collected.length / 8

  return (
    <div className="pb-8">
      <SectionHeader onBack={onBack} icon={iconCollect} title="COLLECT" />

      {/* Progress bar */}
      <div className="px-4 mt-2 mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] text-white/40 tracking-widest uppercase font-bold">Cards Collected</span>
          <span className="text-gold font-black text-sm tracking-widest">{collected.length} / 8</span>
        </div>
        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gold rounded-full transition-all duration-500 shadow-glow-gold"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      {/* Tips callout */}
      <div className="px-4 mb-5">
        <div className="bg-gold/[0.07] border border-gold/20 rounded-2xl p-3 flex flex-col gap-1.5">
          {CARD_TIPS.map((tip, i) => (
            <div key={i} className="flex gap-2">
              <span className="text-gold/50 text-xs shrink-0 mt-0.5">★</span>
              <p className="text-gold/70 text-xs leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Card grid */}
      <div className="px-4 grid grid-cols-2 gap-3">
        {TRADING_CARDS.map((card) => {
          const isCollected = collected.includes(card.id)
          return (
            <button
              key={card.id}
              onClick={() => toggleCard(card.id)}
              aria-label={`${isCollected ? 'uncollect' : 'collect'} ${card.stageName} card`}
              className={[
                'relative w-full text-left p-4 rounded-2xl border transition-all duration-200 active:scale-95',
                isCollected
                  ? 'bg-gradient-to-br from-gold/[0.15] to-gold/[0.05] border-gold/40 shadow-glow-gold'
                  : 'bg-bg-surface border-white/[0.08]',
              ].join(' ')}
            >
              {/* Checkmark overlay */}
              {isCollected && (
                <div className="absolute top-3 right-3 w-5 h-5 bg-gold rounded-full flex items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0d0618" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
              )}

              <p className={`text-sm font-bold leading-tight mb-1.5 ${isCollected ? 'text-gold' : 'text-white'}`}>
                {card.stageName}
              </p>

              <span className={[
                'text-[9px] font-black tracking-widest uppercase px-2 py-0.5 rounded-full',
                card.method === 'booth'
                  ? 'bg-gold/20 text-gold border border-gold/30'
                  : 'bg-amber/15 text-amber border border-amber/30',
              ].join(' ')}>
                {card.method}
              </span>

              <p className="text-white/35 text-[10px] mt-2 leading-relaxed">{card.methodDescription}</p>
            </button>
          )
        })}
      </div>
    </div>
  )
}
