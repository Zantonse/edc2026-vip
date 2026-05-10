export interface AmenityItem {
  title: string
  description: string
  tip: string
}

export const AMENITIES: AmenityItem[] = [
  {
    title: 'VIP Beauty Bar',
    description: 'Complimentary professional styling: hair braiding, glitter application, makeup touch-ups, and body jewel placement. Located at Kinetic Field and Circuit Grounds VIP areas.',
    tip: 'Go at 7:00 PM the moment you arrive. Lines grow to several hours by midnight and often close early.',
  },
  {
    title: 'Air-Conditioned Restrooms',
    description: 'Climate-controlled trailer units with flushing toilets, running water sinks, large mirrors, and dedicated attendants ensuring constant sanitation.',
    tip: 'Use restrooms deepest in the VIP enclave — units nearest the entrance get the highest traffic. Worth the extra 60 seconds of walking.',
  },
  {
    title: 'Charging Lockers',
    description: 'VIP-specific rental lockers with internal universal charging cables. Secure your items while your phone charges — prevents the dead-battery panic at 3 AM.',
    tip: 'Rent on arrival and drop your phone in during the first hour while exploring. Pick it up during the Concierge Hunt window.',
  },
  {
    title: 'VIP Wi-Fi',
    description: "Dedicated high-speed Wi-Fi within the VIP lounges. Cell networks at the Speedway frequently fail under the load of 500,000 people, especially 9 PM – 2 AM.",
    tip: 'Pre-share your group\'s "if separated" meeting point before signal fails. Use Wi-Fi to coordinate, not cell service.',
  },
]
