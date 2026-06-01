import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { ApiPet } from '../types/pet'
import { createPetViewModels } from '../utils/petViewModel'
import { useGalleryState } from './useGalleryState'

const pets = createPetViewModels(
  Array.from({ length: 10 }, (_, index): ApiPet => ({
    created: `Wed May 27 21:${String(index).padStart(2, '0')}:29 UTC 2026`,
    description: index === 9 ? 'Needle match' : 'Regular pet',
    title: `Pet ${index}`,
    url: `https://images.pexels.com/photos/${index}/pet.jpg`,
  })),
)

describe('useGalleryState', () => {
  it('resets pagination when the query changes', () => {
    const { result } = renderHook(() =>
      useGalleryState({
        pets,
        selectedUrls: new Set<string>(),
      }),
    )

    act(() => result.current.setCurrentPage(2))
    expect(result.current.currentPage).toBe(2)

    act(() => result.current.handleQueryChange('needle'))

    expect(result.current.currentPage).toBe(1)
    expect(result.current.matchingPets).toHaveLength(1)
  })
})
