import { useEffect, useMemo, useState } from 'react'
import type { Pet } from '../types/pet'
import { formatFileSize } from '../utils/fileSizes'
import {
  GALLERY_PAGE_SIZE,
  MOBILE_GALLERY_PAGE_SIZE,
  TABLET_GALLERY_PAGE_SIZE,
  paginateItems,
  totalPagesFor,
} from '../utils/pagination'
import { filterAndSortPets } from '../utils/pets'
import type { SortOrder } from '../utils/pets'
import { useImageSizes } from './useImageSizes'

type UseGalleryStateOptions = {
  pets: Pet[]
  selectedUrls: Set<string>
}

export function useGalleryState({ pets, selectedUrls }: UseGalleryStateOptions) {
  const [query, setQuery] = useState('')
  const [sortOrder, setSortOrder] = useState<SortOrder>('name-asc')
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = useResponsivePageSize()

  const matchingPets = useMemo(
    () => filterAndSortPets(pets, { query, sortOrder }),
    [pets, query, sortOrder],
  )
  const totalPages = totalPagesFor(matchingPets.length, pageSize)
  const activePage = Math.min(currentPage, totalPages)
  const visiblePets = paginateItems(matchingPets, activePage, pageSize)
  const pageStart = matchingPets.length === 0 ? 0 : (activePage - 1) * pageSize + 1
  const pageEnd = Math.min(activePage * pageSize, matchingPets.length)
  const pageRange = matchingPets.length === 0 ? '0' : `${pageStart}-${pageEnd}`

  const selectedPets = useMemo(
    () => pets.filter((pet) => selectedUrls.has(pet.url)),
    [pets, selectedUrls],
  )
  const imageSizes = useImageSizes(selectedPets)
  const selectedSize = useMemo(() => {
    return selectedPets.reduce(
      (total, pet) => {
        const size = imageSizes.get(pet.url)

        return {
          bytes: total.bytes + (size ?? 0),
          unknownCount: total.unknownCount + (typeof size === 'number' ? 0 : 1),
        }
      },
      { bytes: 0, unknownCount: 0 },
    )
  }, [imageSizes, selectedPets])

  const selectedSizeLabel =
    selectedPets.length > 0 && selectedSize.unknownCount > 0
      ? `${formatFileSize(selectedSize.bytes)}+ estimated`
      : `${formatFileSize(selectedSize.bytes)} estimated`

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery)
    setCurrentPage(1)
  }

  const handleSortOrderChange = (nextSortOrder: SortOrder) => {
    setSortOrder(nextSortOrder)
    setCurrentPage(1)
  }

  return {
    currentPage: activePage,
    handleQueryChange,
    handleSortOrderChange,
    matchingPets,
    pageRange,
    query,
    selectedPets,
    selectedSizeLabel,
    setCurrentPage,
    sortOrder,
    totalPages,
    visiblePets,
  }
}

const MOBILE_PAGE_QUERY = '(max-width: 679px)'
const TABLET_PAGE_QUERY = '(min-width: 680px) and (max-width: 1059px)'

function useResponsivePageSize() {
  const [pageSize, setPageSize] = useState(getResponsivePageSize)

  useEffect(() => {
    if (!window.matchMedia) {
      return undefined
    }

    const mobileQuery = window.matchMedia(MOBILE_PAGE_QUERY)
    const tabletQuery = window.matchMedia(TABLET_PAGE_QUERY)
    const updatePageSize = () => setPageSize(getResponsivePageSize())

    mobileQuery.addEventListener('change', updatePageSize)
    tabletQuery.addEventListener('change', updatePageSize)
    updatePageSize()

    return () => {
      mobileQuery.removeEventListener('change', updatePageSize)
      tabletQuery.removeEventListener('change', updatePageSize)
    }
  }, [])

  return pageSize
}

function getResponsivePageSize() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return GALLERY_PAGE_SIZE
  }

  if (window.matchMedia(MOBILE_PAGE_QUERY).matches) {
    return MOBILE_GALLERY_PAGE_SIZE
  }

  if (window.matchMedia(TABLET_PAGE_QUERY).matches) {
    return TABLET_GALLERY_PAGE_SIZE
  }

  return GALLERY_PAGE_SIZE
}
