import { describe, expect, it } from 'vitest'
import { fileNameForPet, sanitizeFileName } from './downloads'

describe('sanitizeFileName', () => {
  it('creates readable safe file names', () => {
    expect(sanitizeFileName('Tim & Jim')).toBe('tim-and-jim')
    expect(sanitizeFileName(' Sasha / Midnight ')).toBe('sasha-midnight')
  })

  it('falls back when the title has no usable characters', () => {
    expect(sanitizeFileName('---')).toBe('pet-image')
  })
})

describe('fileNameForPet', () => {
  it('uses the pet title and content type extension', () => {
    expect(
      fileNameForPet(
        {
          title: 'Tim & Jim',
        },
        'image/webp',
      ),
    ).toBe('tim-and-jim.webp')
  })
})
