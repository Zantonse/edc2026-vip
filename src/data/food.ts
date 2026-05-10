export interface Vendor {
  id: string
  name: string
  location: string
  items: string[]
  note: string
}

export interface CourseItem {
  name: string
  description: string
}

export const SALVAGE_CITY = {
  title: 'Salvage City Supper Club',
  subtitle: '60-min immersive dining · Post-apocalyptic theme',
  chef: 'Executive Chef Matt Rolnick — Food Network Chopped Champion',
  price: '$189 per person',
  bookingNote: 'Separate ticket required — NOT included with VIP pass',
  availability: 'Nearly sold out — book immediately at ticketfairy.com/event/salvage-city-supper-club-2026',
  description: 'A 5-course family-style tasting menu paired with free-flowing wines and cocktails. Set inside a post-apocalyptic enclave within the Speedway.',
  performance: 'Live performers embody a post-apocalyptic theme throughout the experience — "an oasis of abundance beyond the end of civilization."',
  courses: [
    { name: 'Black Garlic & Cherry BBQ Pork', description: 'Savory-sweet protein — meat and vegetarian options both available.' },
    { name: 'Short Rib Ragù & Wild Mushroom Ravioli', description: 'Torino-style pasta course with classically trained technique.' },
    { name: 'Citrus Ponzu Rice Noodles with Pepita Salsa Macha', description: 'Vibrant fusion dish, lighter and plant-forward.' },
  ] as CourseItem[],
}

export const VENDORS: Vendor[] = [
  {
    id: 'lao-mazing',
    name: 'Lao-Mazing',
    location: 'Kinetic Field VIP',
    items: ['BBQ Chicken', 'BBQ Steak', 'Sausage with Sticky Rice', 'Papaya Salad', 'Mango Sticky Rice'],
    note: 'The go-to for a full meal. Mango sticky rice is the move at 2 AM.',
  },
  {
    id: 'hibachi',
    name: 'Hibachi Bowls',
    location: 'Near VIP lounges',
    items: ['Hibachi Protein Bowls', 'Rice', 'Grilled Vegetables'],
    note: 'Best source of complex carbs and protein. Essential for sustaining energy across three consecutive nights.',
  },
  {
    id: 'omings',
    name: "Oming's Kitchen",
    location: 'VIP areas',
    items: ['Filipino Lumpia', 'Spring Rolls'],
    note: 'The EDC vet staple. Portable, flavorful, perfect for eating on the move between stages.',
  },
  {
    id: 'agua-fresca',
    name: 'Watermelon Agua Fresca',
    location: 'VIP areas',
    items: ['Watermelon Agua Fresca (36oz)'],
    note: 'Cult following for a reason. The dry desert air is relentless — this is the cure.',
  },
]
