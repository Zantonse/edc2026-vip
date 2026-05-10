interface SecondaryCardProps {
  icon: string
  title: string
  onClick: () => void
}

export function SecondaryCard({ icon, title, onClick }: SecondaryCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex flex-col items-center gap-1.5 py-3 px-1 rounded-2xl bg-bg-surface border border-white/[0.06] transition-all duration-150 active:scale-95 hover:border-white/15"
    >
      <img src={icon} alt="" className="w-7 h-7 rounded-lg" />
      <span className="text-[9px] text-white/45 text-center leading-tight tracking-wide w-full px-1 truncate">
        {title}
      </span>
    </button>
  )
}
