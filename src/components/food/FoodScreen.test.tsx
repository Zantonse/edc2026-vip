import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { FoodScreen } from './FoodScreen'

beforeEach(() => localStorage.clear())

describe('FoodScreen vendor toggle', () => {
  it('renders all 4 vendors', () => {
    render(<FoodScreen onBack={() => {}} />)
    expect(screen.getByText('Lao-Mazing')).toBeInTheDocument()
    expect(screen.getByText('Hibachi Bowls')).toBeInTheDocument()
    expect(screen.getByText("Oming's Kitchen")).toBeInTheDocument()
    expect(screen.getByText('Watermelon Agua Fresca')).toBeInTheDocument()
  })

  it('toggles a vendor as tried on tap', () => {
    render(<FoodScreen onBack={() => {}} />)
    const toggle = screen.getAllByRole('button', { name: /mark lao-mazing/i })[0]
    fireEvent.click(toggle)
    expect(JSON.parse(localStorage.getItem('edc_vendors_tried')!)).toContain('lao-mazing')
  })

  it('un-toggles a vendor on second tap', () => {
    render(<FoodScreen onBack={() => {}} />)
    const toggle = screen.getAllByRole('button', { name: /mark lao-mazing/i })[0]
    fireEvent.click(toggle)
    fireEvent.click(toggle)
    expect(JSON.parse(localStorage.getItem('edc_vendors_tried')!)).not.toContain('lao-mazing')
  })
})
