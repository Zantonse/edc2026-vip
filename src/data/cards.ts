export type AcquisitionMethod = 'booth' | 'roving'

export interface TradingCard {
  id: number
  stageName: string
  method: AcquisitionMethod
  methodDescription: string
}

export const TRADING_CARDS: TradingCard[] = [
  { id: 0, stageName: 'Kinetic Field', method: 'booth', methodDescription: 'Kinetic Field VIP concierge booth' },
  { id: 1, stageName: 'Circuit Grounds', method: 'booth', methodDescription: 'Circuit Grounds VIP concierge booth' },
  { id: 2, stageName: 'Neon Garden', method: 'booth', methodDescription: 'Neon Garden VIP concierge booth' },
  { id: 3, stageName: 'Bionic Jungle', method: 'roving', methodDescription: 'Roving staff — explore near Bionic Jungle or ask at Kinetic booth' },
  { id: 4, stageName: 'Wasteland', method: 'roving', methodDescription: 'Roving staff or hidden activation near Wasteland stage' },
  { id: 5, stageName: 'Cosmic Meadow', method: 'roving', methodDescription: 'Check concierge booths — ask staff for availability' },
  { id: 6, stageName: 'Basspod', method: 'roving', methodDescription: 'Roving staff — re-supply happens hourly, ask any VIP staff' },
  { id: 7, stageName: 'kineticJOURNEY', method: 'roving', methodDescription: '30th anniversary special — limited quantity, ask concierge early' },
]

export const CARD_TIPS = [
  'Concierges re-supply trinkets hourly — lanyards, pins, cooling towels, lip balm, fans.',
  'Stage booths (Kinetic, Circuit, Neon) are the easiest — hit these first.',
  'Roving cards require exploring. Ask any VIP staff member for directions.',
]
