export interface AmenityItem {
  title: string
  description: string
  tip: string
}

export const AMENITIES: AmenityItem[] = [
  {
    title: 'Kandi Bracelet Making Station',
    description: 'VIP-exclusive station with free pony bead supplies to make kandi on-site. Trade using the PLUR handshake: Peace (✌️) → Love (❤️ hands) → Unity (interlaced fingers) → Respect (slide bracelet over). Never buy or sell kandi — always trade 1-for-1.',
    tip: 'Throw a ✌️ at someone to initiate a PLUR trade. Politely declining is always OK. Make extras here to have ready for the rest of the night.',
  },
  {
    title: 'VIP Beauty Bar',
    description: 'Complimentary professional styling: hair braiding, glitter application, makeup touch-ups, and body jewel placement. Open ~4 PM to midnight nightly.',
    tip: 'Arrive near 4 PM on your lowest-priority stage night for the shortest wait. Lines grow to 60+ min by 9 PM and services can run out before midnight.',
  },
  {
    title: 'Air-Conditioned Restrooms',
    description: 'Climate-controlled A/C restroom trailers at Kinetic Field, Circuit Grounds, and Neon Garden VIP areas — the only three stages with this. Flushing toilets, running water, large mirrors.',
    tip: 'Use these over GA portables whenever you\'re near a Tier 1/2 stage. Worth crossing the grounds in Las Vegas May heat.',
  },
  {
    title: 'Charging Lockers',
    description: 'VIP-specific rental lockers with built-in charging cables. Available for 1-, 2-, or 3-day rental. Prevents the dead-phone crisis at 3 AM.',
    tip: 'Rent on arrival and drop your phone in during the first hour. For a group of 5+, a multi-day locker is the single highest-value convenience purchase.',
  },
  {
    title: 'VIP Ferris Wheel',
    description: 'Dedicated VIP Ferris wheel with fast-pass access — no general admission queue. VIP also gets fast-pass lanes for carnival rides in GA areas.',
    tip: 'Best views of the main stage skyline from the top. Hit it during a transition between sets when ride lines are shortest.',
  },
  {
    title: 'VIP Wi-Fi',
    description: "Dedicated high-speed Wi-Fi within the VIP lounges. Cell networks at the Speedway frequently fail under the load of 500,000+ people, especially 9 PM – 2 AM.",
    tip: 'Pre-share your group\'s "if separated" meeting point (Neon Garden lounge is the best) before signal fails. Use Wi-Fi to coordinate, not cell service.',
  },
]
