import type { Pet } from '../types/pet'
import { mapWithConcurrency } from './concurrency'

const DOWNLOAD_CONCURRENCY = 4

type DownloadResult = {
  failureCount: number
  successCount: number
}

export async function downloadPetImages(pets: Pet[]): Promise<DownloadResult> {
  const results = await mapWithConcurrency(pets, DOWNLOAD_CONCURRENCY, async (pet) => {
    try {
      await downloadPetImage(pet)
      return true
    } catch {
      return false
    }
  })

  const successCount = results.filter(Boolean).length

  return {
    failureCount: results.length - successCount,
    successCount,
  }
}

export function sanitizeFileName(value: string): string {
  const safeName = value
    .trim()
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-+|-+$)/g, '')
    .slice(0, 64)

  return safeName || 'pet-image'
}

export function fileNameForPet(pet: Pick<Pet, 'title'>, contentType: string): string {
  return `${sanitizeFileName(pet.title)}.${extensionForContentType(contentType)}`
}

async function downloadPetImage(pet: Pet): Promise<void> {
  const response = await fetch(pet.url)

  if (!response.ok) {
    throw new Error(`Could not download ${pet.title}`)
  }

  const blob = await response.blob()
  const blobUrl = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = blobUrl
  link.download = fileNameForPet(pet, blob.type)
  document.body.append(link)
  link.click()
  link.remove()

  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 0)
}

function extensionForContentType(contentType: string): string {
  if (contentType.includes('png')) {
    return 'png'
  }

  if (contentType.includes('webp')) {
    return 'webp'
  }

  return 'jpg'
}
