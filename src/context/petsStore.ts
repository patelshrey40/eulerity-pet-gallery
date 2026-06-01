import { createContext } from 'react'
import type { Pet } from '../types/pet'

export type PetsContextValue = {
  error: string | null
  isEmpty: boolean
  isLoading: boolean
  pets: Pet[]
  refetch: () => void
}

export const PetsContext = createContext<PetsContextValue | null>(null)
