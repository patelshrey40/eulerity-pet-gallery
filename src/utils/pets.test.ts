import { describe, expect, it } from 'vitest'
import type { ApiPet } from '../types/pet'
import { createPetViewModels } from './petViewModel'
import { filterAndSortPets, findPetById, petIdForPet } from './pets'

const apiPets: ApiPet[] = [
  {
    created: 'Wed May 27 21:35:29 UTC 2026',
    description: 'Excellent hunter',
    title: 'Midnight',
    url: 'https://images.pexels.com/photos/123/midnight.jpg',
  },
  {
    created: 'Wed May 27 21:34:29 UTC 2026',
    description: 'Loves peanut butter',
    title: 'Montana',
    url: 'https://images.pexels.com/photos/456/montana.jpg',
  },
  {
    created: 'Wed May 27 21:33:29 UTC 2026',
    description: 'The best buds',
    title: 'Tim & Jim',
    url: 'https://images.pexels.com/photos/789/tim-jim.jpg',
  },
]
const pets = createPetViewModels(apiPets)

describe('filterAndSortPets', () => {
  it('filters by title or description', () => {
    expect(filterAndSortPets(pets, { query: 'hunter', sortOrder: 'name-asc' })).toEqual([
      pets[0],
    ])
    expect(filterAndSortPets(pets, { query: 'tim', sortOrder: 'name-asc' })).toEqual([pets[2]])
  })

  it('sorts by name in both directions without mutating the source array', () => {
    const sourceOrder = pets.map((pet) => pet.title)
    const descending = filterAndSortPets(pets, { query: '', sortOrder: 'name-desc' })

    expect(descending.map((pet) => pet.title)).toEqual(['Tim & Jim', 'Montana', 'Midnight'])
    expect(pets.map((pet) => pet.title)).toEqual(sourceOrder)
  })

  it('sorts by creation date in both directions', () => {
    expect(filterAndSortPets(pets, { query: '', sortOrder: 'date-newest' })[0]).toBe(pets[0])
    expect(filterAndSortPets(pets, { query: '', sortOrder: 'date-oldest' })[0]).toBe(pets[2])
  })
})

describe('pet routes', () => {
  it('creates stable route IDs and resolves pets by ID', () => {
    const petId = petIdForPet(pets[2])

    expect(petId).toBe('tim-and-jim-789')
    expect(findPetById(pets, petId)).toBe(pets[2])
  })
})
