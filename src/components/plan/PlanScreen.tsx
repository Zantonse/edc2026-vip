interface Props { onBack: () => void; night: 1 | 2 | 3; onNightChange: (n: 1 | 2 | 3) => void }
export function PlanScreen({ onBack }: Props) {
  return <div className="p-4 text-white">Plan — coming soon</div>
}
