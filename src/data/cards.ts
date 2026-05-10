export type AcquisitionMethod = 'booth' | 'roving'

export interface TradingCard {
  id: number
  stageName: string
  method: AcquisitionMethod
  methodDescription: string
}

export const TRADING_CARDS: TradingCard[] = [
  { id: 0, stageName: 'Kinetic Field', method: 'booth', methodDescription: 'Kinetic Field VIP concierge booth — RAREST card, go early Night 1' },
  { id: 1, stageName: 'Circuit Grounds', method: 'booth', methodDescription: 'Circuit Grounds VIP concierge booth — gives 3 cards at once, start here' },
  { id: 2, stageName: 'Neon Garden', method: 'booth', methodDescription: 'Neon Garden VIP concierge booth' },
  { id: 3, stageName: 'Cosmic Meadow', method: 'booth', methodDescription: 'VIP concierge at Cosmic Meadow area — ask any VIP staff to direct you' },
  { id: 4, stageName: 'Basspod', method: 'booth', methodDescription: 'VIP concierge at Basspod area — ask VIP staff to direct you' },
  { id: 5, stageName: 'Wasteland', method: 'booth', methodDescription: 'VIP concierge at Wasteland area — ask VIP staff to direct you' },
  { id: 6, stageName: 'Quantum Valley', method: 'booth', methodDescription: 'VIP concierge at Quantum Valley area — ask VIP staff to direct you' },
  { id: 7, stageName: 'Stereo Bloom', method: 'roving', methodDescription: 'No VIP zone at Stereo Bloom — ask main concierge at Kinetic Field on Night 1' },
]

export const CARD_TIPS = [
  'Start at Circuit Grounds — that concierge gives 3 cards at once. Most efficient first stop.',
  'Kinetic Field card is the rarest — go Night 1 within the first hour before it runs out.',
  'Stereo Bloom has no VIP zone — ask the main Kinetic Field concierge how to get it on arrival.',
  'Concierges also carry trinkets: lanyards, pins, cooling towels, lip balm. Ask while you\'re there.',
]
