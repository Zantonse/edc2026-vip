interface PrimaryCardProps {
  icon: string
  title: string
  subtitle: string
  badge?: string
  featured?: boolean
  onClick: () => void
}

export function PrimaryCard({
  icon,
  title,
  subtitle,
  badge,
  featured = false,
  onClick,
}: PrimaryCardProps) {
  return (
    <button
      onClick={onClick}
      className={[
        'relative w-full text-left p-4 rounded-2xl transition-all duration-150 active:scale-95',
        featured
          ? 'border border-gold/40 shadow-glow-gold'
          : 'bg-bg-surface border border-white/10',
      ].join(' ')}
      style={
        featured
          ? { background: 'linear-gradient(135deg, rgba(255,210,0,0.13) 0%, rgba(255,107,107,0.06) 100%)' }
          : undefined
      }
    >
      {badge && (
        <span className="absolute top-3 right-3 bg-gold text-[#0d0618] text-[9px] font-black px-2 py-0.5 rounded-full tracking-wider">
          {badge}
        </span>
      )}

      <img
        src={icon}
        alt=""
        className="w-10 h-10 rounded-xl mb-3"
        style={featured ? { filter: 'drop-shadow(0 0 8px rgba(255,210,0,0.5))' } : undefined}
      />

      <p
        className={[
          'text-sm font-bold tracking-wide leading-tight',
          featured ? 'text-gold' : 'text-white',
        ].join(' ')}
      >
        {title}
      </p>
      <p className="text-[11px] text-white/40 mt-0.5 tracking-wide">{subtitle}</p>
    </button>
  )
}
