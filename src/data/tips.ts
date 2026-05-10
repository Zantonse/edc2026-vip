export interface TipSection {
  title: string
  icon: string
  tips: string[]
}

export const TIP_SECTIONS: TipSection[] = [
  {
    title: 'Entry & Access',
    icon: '🎟',
    tips: [
      'Use VIP fast-pass entry lanes — arrive between 7–10 PM for the shortest waits.',
      'Opening Ceremony at Cosmic Meadow begins at sunset — arrive early if this matters to you.',
    ],
  },
  {
    title: 'Transport',
    icon: '🚌',
    tips: [
      'VIP shuttle from Virgin Hotels has Fast Pass boarding — you board and leave first.',
      'Helicopter flights over the Electric Sky are available for aerial views and to skip traffic entirely.',
    ],
  },
  {
    title: 'Navigation',
    icon: '🗺',
    tips: [
      'Use Fast Pass lines for carnival rides not just for fun — the aerial view helps you plan your next stage move.',
      'VIP water refill stations are near the viewing decks. Hydrate constantly in the dry desert air.',
    ],
  },
  {
    title: 'PLUR Culture',
    icon: '✌',
    tips: [
      "PLUR = Peace, Love, Unity, Respect. It's the foundation of EDC's community — live it.",
      'Kandi trading ritual: touch fingertips (P), then cross fingers (L), grip hands (U), slide bracelet over (R). The bracelet you give carries meaning.',
      'Kandi-making stations are in the VIP lounges — make extra to trade.',
    ],
  },
  {
    title: 'Safety',
    icon: '🛡',
    tips: [
      'Agree on a group meeting point before you separate — cell service fails at peak hours.',
      'Charge your phone fully before leaving the hotel every night.',
      'Buddy system in large crowds. Text your location to someone when moving between stages alone.',
    ],
  },
]
