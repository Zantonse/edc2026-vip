import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { useStorage } from './useStorage'

beforeEach(() => localStorage.clear())

describe('useStorage', () => {
  it('returns default value when key is absent', () => {
    const { result } = renderHook(() => useStorage<number[]>('test_key', []))
    expect(result.current[0]).toEqual([])
  })

  it('persists a new value to localStorage', () => {
    const { result } = renderHook(() => useStorage<number[]>('test_key', []))
    act(() => result.current[1]([1, 2, 3]))
    expect(result.current[0]).toEqual([1, 2, 3])
    expect(JSON.parse(localStorage.getItem('test_key')!)).toEqual([1, 2, 3])
  })

  it('reads an existing value from localStorage on mount', () => {
    localStorage.setItem('test_key', JSON.stringify([5, 6]))
    const { result } = renderHook(() => useStorage<number[]>('test_key', []))
    expect(result.current[0]).toEqual([5, 6])
  })

  it('returns default value when localStorage contains invalid JSON', () => {
    localStorage.setItem('test_key', 'not-json{{{')
    const { result } = renderHook(() => useStorage<number[]>('test_key', []))
    expect(result.current[0]).toEqual([])
  })
})
