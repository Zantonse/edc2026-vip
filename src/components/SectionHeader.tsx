import { BackButton } from './BackButton'

interface SectionHeaderProps {
  onBack: () => void
  icon: string
  title: string
}

export function SectionHeader({ onBack, icon, title }: SectionHeaderProps) {
  return (
    <div className="px-4 pt-4 pb-2">
      <BackButton onBack={onBack} />
      <div className="flex items-center gap-3 mt-2">
        <img src={icon} alt="" className="w-10 h-10 rounded-xl" />
        <h1 className="text-xl font-bold tracking-widest uppercase text-white">
          {title}
        </h1>
      </div>
    </div>
  )
}
