import { describe, expect, it } from 'vitest'
import { createPetViewModel, optimizedImageUrl } from './petViewModel'

describe('createPetViewModel', () => {
  it('adds stable IDs, parsed dates, search text, and optimized display URLs', () => {
    const pet = createPetViewModel({
      created: 'Wed May 27 21:33:29 UTC 2026',
      description: 'The best buds',
      title: 'Tim & Jim',
      url: 'https://images.pexels.com/photos/789/tim-jim.jpg?format=tiny',
    })

    expect(pet.id).toBe('tim-and-jim-789')
    expect(pet.createdAt).toBeGreaterThan(0)
    expect(pet.searchText).toBe('tim & jim the best buds')
    expect(pet.thumbnailUrl).toContain('w=640')
    expect(pet.thumbnailUrl).toContain('h=480')
    expect(pet.detailImageUrl).toContain('w=1200')
    expect(pet.url).toBe('https://images.pexels.com/photos/789/tim-jim.jpg?format=tiny')
  })
})

describe('optimizedImageUrl', () => {
  it('leaves non-Pexels image URLs unchanged', () => {
    expect(optimizedImageUrl('https://example.com/pet.jpg', { height: 480, width: 640 })).toBe(
      'https://example.com/pet.jpg',
    )
  })
})
