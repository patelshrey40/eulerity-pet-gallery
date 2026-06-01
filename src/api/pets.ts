import type { ApiPet } from '../types/pet'

export const PETS_ENDPOINT = 'https://eulerity-hackathon.appspot.com/pets'

export async function fetchPets(signal?: AbortSignal): Promise<ApiPet[]> {
  const response = await fetch(PETS_ENDPOINT, { signal })

  if (!response.ok) {
    throw new Error(`Pets request failed with status ${response.status}`)
  }

  const data: unknown = await response.json()

  if (!Array.isArray(data) || !data.every(isPet)) {
    throw new Error('Pets response did not match the expected shape')
  }

  return data
}

function isPet(value: unknown): value is ApiPet {
  if (!value || typeof value !== 'object') {
    return false
  }

  const candidate = value as Record<string, unknown>

  return (
    typeof candidate.title === 'string' &&
    typeof candidate.description === 'string' &&
    typeof candidate.url === 'string' &&
    typeof candidate.created === 'string'
  )
}
