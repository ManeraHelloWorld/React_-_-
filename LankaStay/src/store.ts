import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Trip } from './types'

export function dateAfter(days: number) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toLocaleDateString('sv-SE')
}

interface SearchStore {
  trip: Trip
  city: string
  search: (trip: Trip, city: string) => void
}

export const useSearch = create<SearchStore>((set) => ({
  trip: { check_in: dateAfter(1), check_out: dateAfter(3), guests: 2 },
  city: '',
  search: (trip, city) => set({ trip, city }),
}))

interface FavoritesStore {
  ids: number[]
  toggle: (id: number) => void
}

export const useFavorites = create<FavoritesStore>()(persist((set, get) => ({
  ids: [],
  toggle(id) {
    const ids = get().ids
    if (ids.includes(id)) {
      set({ ids: ids.filter(number => number !== id) })
    } else {
      set({ ids: [...ids, id] })
    }
  },
}), { name: 'lanka-favorites' }))
