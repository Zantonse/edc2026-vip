export interface StageFeature {
  title: string
  description: string
  tip?: string
}

export type StageVipTier = 'full' | 'lounge' | 'dance'

export interface Stage {
  id: 'kinetic' | 'circuit' | 'neon' | 'cosmic' | 'basspod' | 'wasteland' | 'quantum'
  name: string
  subtitle: string
  vipTier: StageVipTier
  features: StageFeature[]
}

export const VIP_TIER_LABEL: Record<StageVipTier, string> = {
  full: 'Deck + Dance + A/C',
  lounge: 'Full Lounge + A/C',
  dance: 'VIP Dance Area',
}

export const STAGES: Stage[] = [
  {
    id: 'kinetic',
    name: 'Kinetic Field',
    subtitle: 'The kineticJOURNEY Experience',
    vipTier: 'full',
    features: [
      {
        title: 'Elevated Viewing Deck',
        description: 'Multi-level platform with unobstructed views of the main stage centerpiece and pyrotechnic displays. The only elevated deck in all of VIP.',
        tip: 'Arrive early to claim front-row deck position before headline sets.',
      },
      {
        title: 'Dedicated VIP Dance Area + Photo Op',
        description: 'Ground-level VIP section near the sound systems with personal space. Interactive photo op inside the zone.',
      },
      {
        title: 'Air-Conditioned Bathrooms',
        description: 'One of three VIP areas with A/C restrooms (also at Circuit Grounds and Neon Garden). Worth crossing the grounds for on a hot night.',
      },
      {
        title: 'Beats & Breakfast',
        description: 'Complimentary pastries and orange juice served 4:00–5:30 AM every night. First come, first served while supplies last.',
        tip: 'Non-negotiable. Stay for sunrise. Groups of 5+ should arrive by 4 AM sharp.',
      },
    ],
  },
  {
    id: 'circuit',
    name: 'Circuit Grounds',
    subtitle: 'Underground Enclaves',
    vipTier: 'full',
    features: [
      {
        title: 'Dedicated VIP Dance Area + Photo Op',
        description: 'Dedicated VIP floor inside the LED wall spectacle. Lower density than GA with a dedicated interactive photo op.',
      },
      {
        title: 'Air-Conditioned Bathrooms',
        description: 'One of three VIP areas with A/C restrooms. Shared between VIP zone regulars — use these over GA portables whenever possible.',
      },
      {
        title: 'Trading Card Tip',
        description: 'The Circuit Grounds concierge reportedly hands out 3 cards at once — making this the most efficient first stop for your card collection run.',
        tip: 'Hit Circuit Grounds concierge on Night 1 within the first hour of arrival to batch-collect.',
      },
    ],
  },
  {
    id: 'neon',
    name: 'Neon Garden',
    subtitle: 'Factory 93 · Techno & House',
    vipTier: 'lounge',
    features: [
      {
        title: 'Full VIP Lounge (Food + Games + Dance)',
        description: 'The most expansive non-Kinetic VIP footprint. Full lounge with dance floor, food service, games, interactive photo op, and air-conditioned bathrooms.',
        tip: 'Use this as your group\'s default regroup point — it\'s the best place to find lost crew mid-night.',
      },
      {
        title: 'Giant Chess & Vintage Arcade',
        description: 'Interactive games inside the lounge facilitate social connection away from the main audio arrays.',
        tip: 'Best visited 2–4 AM during the Social Pivot window.',
      },
      {
        title: 'Air-Conditioned Bathrooms',
        description: 'A/C restrooms on-site. One of only three VIP areas (with Kinetic Field and Circuit Grounds) that have this.',
      },
    ],
  },
  {
    id: 'cosmic',
    name: 'Cosmic Meadow',
    subtitle: 'Open Air · kineticJOURNEY Stage',
    vipTier: 'dance',
    features: [
      {
        title: 'Dedicated VIP Dance Area',
        description: 'Open-air VIP section with personal space away from the GA crowd. No dedicated A/C bathrooms or concierge at this stage — return to Kinetic Field or Circuit for those.',
      },
      {
        title: 'Best For',
        description: 'Open-air sets with bigger sound systems. Good option when Kinetic Field VIP is at peak density and you need room to move.',
        tip: 'Swap between Cosmic Meadow and Kinetic Field depending on crowd density — both carry the main production sound.',
      },
    ],
  },
  {
    id: 'basspod',
    name: 'Basspod',
    subtitle: 'Bass · Dubstep · Riddim',
    vipTier: 'dance',
    features: [
      {
        title: 'Dedicated VIP Dance Area',
        description: 'Dedicated VIP floor in the bass haven. Full low-end sound system tuned for sub frequencies. No A/C bathrooms or concierge at this stage.',
        tip: 'Head to Kinetic Field or Circuit Grounds VIP for food, trading cards, and A/C — then return for sets.',
      },
      {
        title: 'Best For',
        description: 'Bass music heads (dubstep, riddim, heavy trap). If this is your primary genre, you have a proper VIP space here and don\'t need to stand in GA.',
      },
    ],
  },
  {
    id: 'wasteland',
    name: 'Wasteland',
    subtitle: 'Techno · Industrial · Dark',
    vipTier: 'dance',
    features: [
      {
        title: 'Dedicated VIP Dance Area',
        description: 'Industrial warehouse aesthetic with a dedicated VIP section. Grittier and more intimate than the main stages. No A/C bathrooms or concierge here.',
      },
      {
        title: 'Best For',
        description: 'Techno and industrial sets. The most underground-feeling stage at EDC with a dedicated crowd.',
        tip: 'Go late — Wasteland artists typically perform best from 2 AM onwards when the crowd has fully committed to the dark warehouse vibe.',
      },
    ],
  },
  {
    id: 'quantum',
    name: 'Quantum Valley',
    subtitle: 'Experimental · Future Bass · Art',
    vipTier: 'dance',
    features: [
      {
        title: 'Dedicated VIP Dance Area',
        description: 'Experimental stage with its own VIP zone. Cutting-edge visuals and forward-thinking sound design. No A/C bathrooms or concierge at this stage.',
      },
      {
        title: 'Best For',
        description: 'Exploratory sets and unexpected artists. The stage where EDC books acts you might not recognize but should — often the most memorable surprise of the weekend.',
        tip: 'Check the schedule for unrecognized names — Quantum Valley is where you discover your next favorite artist.',
      },
    ],
  },
]
