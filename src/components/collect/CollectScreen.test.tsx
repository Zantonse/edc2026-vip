import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { CollectScreen } from './CollectScreen'

beforeEach(() => localStorage.clear())

describe('CollectScreen', () => {
  it('shows 0/8 progress on first load', () => {
    render(<CollectScreen onBack={() => {}} />)
    expect(screen.getByText(/0\s*\/\s*8/)).toBeInTheDocument()
  })

  it('marks a card collected on tap', () => {
    render(<CollectScreen onBack={() => {}} />)
    const card = screen.getAllByRole('button', { name: /collect kinetic field card/i })[0]
    fireEvent.click(card)
    expect(JSON.parse(localStorage.getItem('edc_cards_collected')!)).toContain(0)
  })

  it('updates progress after collecting', () => {
    render(<CollectScreen onBack={() => {}} />)
    fireEvent.click(screen.getAllByRole('button', { name: /collect kinetic field card/i })[0])
    expect(screen.getByText(/1\s*\/\s*8/)).toBeInTheDocument()
  })

  it('un-collects a card on second tap', () => {
    render(<CollectScreen onBack={() => {}} />)
    const card = screen.getAllByRole('button', { name: /collect kinetic field card/i })[0]
    fireEvent.click(card)
    fireEvent.click(card)
    expect(JSON.parse(localStorage.getItem('edc_cards_collected')!)).not.toContain(0)
  })
})
