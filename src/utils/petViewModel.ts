import type { ApiPet, Pet } from '../types/pet'
import { createdTimestamp } from './dates'

export function createPetViewModels(pets: ApiPet[]): Pet[] {
  return pets.map(createPetViewModel)
}

export function createPetViewModel(pet: ApiPet): Pet {
  return {
    ...pet,
    createdAt: createdTimestamp(pet.created),
    detailImageUrl: optimizedImageUrl(pet.url, { height: 900, width: 1200 }),
    id: petRouteId(pet),
    searchText: normalizeSearchText(`${pet.title} ${pet.description}`),
    thumbnailUrl: optimizedImageUrl(pet.url, { height: 480, width: 640 }),
  }
}

export function petRouteId(pet: Pick<ApiPet, 'title' | 'url'>): string {
  const photoId = pet.url.match(/\/photos\/([^/]+)/)?.[1]
  return [slugify(pet.title), photoId].filter(Boolean).join('-')
}

export function normalizeSearchText(value: string): string {
  return value.trim().toLowerCase()
}

export function optimizedImageUrl(
  imageUrl: string,
  { height, width }: { height: number; width: number },
): string {
  try {
    const url = new URL(imageUrl)

    if (!url.hostname.includes('pexels.com')) {
      return imageUrl
    }

    url.searchParams.set('auto', 'compress')
    url.searchParams.set('cs', 'tinysrgb')
    url.searchParams.set('fit', 'crop')
    url.searchParams.set('h', `${height}`)
    url.searchParams.set('w', `${width}`)

    return url.toString()
  } catch {
    return imageUrl
  }
}

function slugify(value: string): string {
  return (
    normalizeSearchText(value)
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-+|-+$)/g, '') || 'pet'
  )
}
