import { useState } from 'react'

export function useStorage<T>(key: string, defaultValue: T): [T, (value: T) => void] {
  const [stored, setStored] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key)
      return item !== null ? (JSON.parse(item) as T) : defaultValue
    } catch {
      return defaultValue
    }
  })

  const setValue = (value: T) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      setStored(value)
    } catch {
      // QuotaExceededError — fail silently, state still updates in memory
      setStored(value)
    }
  }

  return [stored, setValue]
}
