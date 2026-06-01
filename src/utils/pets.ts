import type { Pet } from '../types/pet'

export type SortOrder = 'name-asc' | 'name-desc' | 'date-newest' | 'date-oldest'

type FilterOptions = {
  query: string
  sortOrder: SortOrder
}

export function filterAndSortPets(pets: Pet[], { query, sortOrder }: FilterOptions): Pet[] {
  const normalizedQuery = normalize(query)

  return pets
    .filter((pet) => {
      if (!normalizedQuery) {
        return true
      }

      return pet.searchText.includes(normalizedQuery)
    })
    .sort((first, second) => comparePets(first, second, sortOrder))
}

export function petIdForPet(pet: Pet): string {
  return pet.id
}

export function findPetById(pets: Pet[], petId: string | undefined): Pet | undefined {
  return pets.find((pet) => pet.id === petId)
}

function comparePets(first: Pet, second: Pet, sortOrder: SortOrder): number {
  if (sortOrder === 'date-newest') {
    return second.createdAt - first.createdAt || first.title.localeCompare(second.title)
  }

  if (sortOrder === 'date-oldest') {
    return first.createdAt - second.createdAt || first.title.localeCompare(second.title)
  }

  const direction = sortOrder === 'name-asc' ? 1 : -1
  return direction * first.title.localeCompare(second.title)
}

function normalize(value: string): string {
  return value.trim().toLowerCase()
}
