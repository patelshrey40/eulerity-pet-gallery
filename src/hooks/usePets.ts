import { useContext } from 'react'
import { PetsContext } from '../context/petsStore'

export function usePets() {
  const context = useContext(PetsContext)

  if (!context) {
    throw new Error('usePets must be used inside PetsProvider')
  }

  return context
}
