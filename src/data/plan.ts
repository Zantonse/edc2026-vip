export interface TimelineEntry {
  timeRange: string
  title: string
  subtitle: string
  location: string
  tip: string
  highlight?: boolean
}

export const TIMELINE: TimelineEntry[] = [
  {
    timeRange: '7:00 – 8:00 PM',
    title: 'Aesthetics Window',
    subtitle: 'VIP Beauty Bar',
    location: 'Kinetic Field or Circuit Grounds VIP',
    tip: 'Go immediately on arrival — lines grow to hours by midnight. Hair braiding, glitter, makeup, body jewels.',
    highlight: true,
  },
  {
    timeRange: '8:00 – 10:00 PM',
    title: 'Concierge Hunt',
    subtitle: 'Trading Card Collection',
    location: 'Kinetic, Circuit & Neon Garden booths',
    tip: 'Visit all 3 concierge booths. Grab your stage cards. Locate hidden bars and special VIP photo ops while crowds are still light.',
  },
  {
    timeRange: '10:00 PM – 2:00 AM',
    title: 'Peak Performance',
    subtitle: 'VIP Viewing Decks',
    location: 'Kinetic Field & Circuit Grounds VIP decks',
    tip: 'Elevated vantage points are best for headline acts — the scale of production only lands from a distance. Use fast-pass rides to scout stage transitions.',
  },
  {
    timeRange: '2:00 – 4:00 AM',
    title: 'Social Pivot',
    subtitle: 'Neon Garden VIP Lounge',
    location: 'Neon Garden (Factory 93)',
    tip: 'Best hours for giant chess, vintage arcade, and deep techno. The "techno fam" scene is most alive here at this hour.',
  },
  {
    timeRange: '4:00 – 5:30 AM',
    title: 'Sunrise Recovery',
    subtitle: 'Beats & Breakfast',
    location: 'Kinetic Field VIP',
    tip: "Complimentary donuts, muffins, fruit, and coffee. Find a spot on the viewing deck to watch sunrise over the Speedway. Don't miss this.",
    highlight: true,
  },
]

export const NIGHT_DATES: Record<1 | 2 | 3, string> = {
  1: 'MAY 15',
  2: 'MAY 16',
  3: 'MAY 17',
}
