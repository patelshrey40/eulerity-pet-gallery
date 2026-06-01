import { useEffect, useMemo, useState } from 'react'
import type { Pet } from '../types/pet'
import { mapWithConcurrency } from '../utils/concurrency'
import { fetchImageSize } from '../utils/fileSizes'

const SIZE_LOOKUP_CONCURRENCY = 4

export function useImageSizes(pets: Pet[]): Map<string, number | null> {
  const urls = useMemo(() => pets.map((pet) => pet.url), [pets])
  const [sizes, setSizes] = useState<Map<string, number | null>>(() => new Map())

  useEffect(() => {
    const missingUrls = urls.filter((url) => !sizes.has(url))

    if (missingUrls.length === 0) {
      return
    }

    let isActive = true

    void mapWithConcurrency(missingUrls, SIZE_LOOKUP_CONCURRENCY, async (url) => ({
        size: await fetchImageSize(url).catch(() => null),
        url,
      })).then((results) => {
      if (!isActive) {
        return
      }

      setSizes((current) => {
        const next = new Map(current)

        results.forEach(({ size, url }) => next.set(url, size))

        return next
      })
    })

    return () => {
      isActive = false
    }
  }, [sizes, urls])

  return sizes
}
