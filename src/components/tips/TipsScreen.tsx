import { SectionHeader } from '../SectionHeader'
import { TIP_SECTIONS } from '../../data/tips'
import iconTips from '../../assets/icons/icon-tips.png'

interface Props { onBack: () => void }

export function TipsScreen({ onBack }: Props) {
  return (
    <div className="pb-8">
      <SectionHeader onBack={onBack} icon={iconTips} title="TIPS & PLUR" />
      <div className="px-4 mt-4 flex flex-col gap-6">
        {TIP_SECTIONS.map((section) => (
          <section key={section.title}>
            <h3 className="text-gold font-bold text-sm tracking-widest uppercase mb-3">
              {section.title}
            </h3>
            <div className="flex flex-col gap-2">
              {section.tips.map((tip, i) => (
                <div key={i} className="bg-bg-surface border border-white/10 rounded-xl p-3 flex gap-3">
                  <span className="text-gold/60 text-sm mt-0.5 shrink-0">✦</span>
                  <p className="text-white/70 text-sm leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
