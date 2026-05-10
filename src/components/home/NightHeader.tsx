const NIGHT_DATES: Record<1 | 2 | 3, string> = {
  1: 'MAY 15',
  2: 'MAY 16',
  3: 'MAY 17',
}

interface NightHeaderProps {
  night: 1 | 2 | 3
  onNightChange: (n: 1 | 2 | 3) => void
}

export function NightHeader({ night, onNightChange }: NightHeaderProps) {
  return (
    <div className="pt-6 pb-4">
      <div className="mb-5">
        <div className="flex items-baseline gap-3">
          <h1
            className="text-[2.2rem] font-black uppercase leading-none text-gold"
            style={{ letterSpacing: '0.18em', textShadow: '0 0 30px rgba(255,210,0,0.4)' }}
          >
            EDC 2026
          </h1>
          <span className="text-[10px] font-bold tracking-[0.2em] text-white/20 uppercase self-center">
            30TH
          </span>
        </div>
        <p className="text-[10px] tracking-[0.3em] text-white/35 uppercase mt-1.5">
          kineticJOURNEY · VIP GUIDE
        </p>
      </div>

      <div className="flex gap-2">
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
            NIGHT {n} · {NIGHT_DATES[n]}
          </button>
        ))}
      </div>
    </div>
  )
}
