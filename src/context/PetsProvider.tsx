import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { fetchPets } from '../api/pets'
import type { Pet } from '../types/pet'
import { createPetViewModels } from '../utils/petViewModel'
import { PetsContext } from './petsStore'

type PetsProviderProps = {
  children: ReactNode
}

type PetsState = {
  error: string | null
  isLoading: boolean
  pets: Pet[]
}

export function PetsProvider({ children }: PetsProviderProps) {
  const [state, setState] = useState<PetsState>({
    error: null,
    isLoading: true,
    pets: [],
  })

  const refetch = useCallback(() => {
    setState((current) => ({ ...current, error: null, isLoading: true }))

    void fetchPets()
      .then((pets) => {
        setState({
          error: null,
          isLoading: false,
          pets: createPetViewModels(pets),
        })
      })
      .catch((requestError: unknown) => {
        setState((current) => ({
          ...current,
          error: toErrorMessage(requestError),
          isLoading: false,
        }))
      })
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    void fetchPets(controller.signal)
      .then((pets) => {
        setState({
          error: null,
          isLoading: false,
          pets: createPetViewModels(pets),
        })
      })
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) {
          setState((current) => ({
            ...current,
            error: toErrorMessage(requestError),
            isLoading: false,
          }))
        }
      })

    return () => controller.abort()
  }, [])

  const value = useMemo(
    () => ({
      ...state,
      isEmpty: !state.isLoading && !state.error && state.pets.length === 0,
      refetch,
    }),
    [refetch, state],
  )

  return <PetsContext.Provider value={value}>{children}</PetsContext.Provider>
}

function toErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Could not load pets. Please try again.'
}
