export interface StageFeature {
  title: string
  description: string
  tip?: string
}

export interface Stage {
  id: 'kinetic' | 'circuit' | 'neon'
  name: string
  subtitle: string
  features: StageFeature[]
}

export const STAGES: Stage[] = [
  {
    id: 'kinetic',
    name: 'Kinetic Field',
    subtitle: 'The kineticJOURNEY Experience',
    features: [
      {
        title: 'Elevated Viewing Deck',
        description: 'Multi-level platform with unobstructed views of the centerpiece and pyrotechnic displays. Best spot for the full production scale.',
        tip: 'Arrive early to claim front-row deck position before headline sets.',
      },
      {
        title: 'Dedicated Dance Area',
        description: 'Ground-level section near the sound systems with personal space — lower density than GA floor.',
      },
      {
        title: 'Beats & Breakfast',
        description: 'Complimentary continental service 4:00–5:30 AM every night. Donuts, muffins, fruit, and coffee.',
        tip: 'Non-negotiable. Stay for sunrise.',
      },
    ],
  },
  {
    id: 'circuit',
    name: 'Circuit Grounds',
    subtitle: 'Underground Enclaves',
    features: [
      {
        title: 'LED Wall Sanctuary',
        description: 'Massive LED walls surround the audience. VIP area offers a refuge from the high-intensity crowd movements while staying inside the spectacle.',
      },
      {
        title: 'Hidden Speakeasy Bar',
        description: 'A concealed bar offering curated craft cocktails in an intimate setting — requires exploration to discover.',
        tip: 'Explore the perimeter of the Circuit VIP area. Look for an unmarked entrance or ask a concierge for a nudge.',
      },
    ],
  },
  {
    id: 'neon',
    name: 'Neon Garden',
    subtitle: 'Factory 93 · The Temple of Minimalism',
    features: [
      {
        title: 'Subliminal Minimalism Lounge',
        description: 'Designed for deep immersion in techno and house music. Low sensory overhead vs. Kinetic Field — ideal for recharging mid-night.',
      },
      {
        title: 'Giant Chess & Vintage Arcade',
        description: 'Interactive games facilitate social interaction away from the main audio arrays. A genuine way to meet people in the premium demographic.',
        tip: 'Best visited 2–4 AM during the Social Pivot window.',
      },
    ],
  },
]
