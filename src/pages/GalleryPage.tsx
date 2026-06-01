import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import styled from 'styled-components'
import { Pagination } from '../components/Pagination'
import { PetGrid } from '../components/PetGrid'
import { StatusView } from '../components/StatusView'
import { Toolbar } from '../components/Toolbar'
import { useSelection } from '../context/useSelection'
import { useGalleryState } from '../hooks/useGalleryState'
import { usePets } from '../hooks/usePets'
import { fadeUp } from '../utils/animations'
import { downloadPetImages } from '../utils/downloads'

type DownloadState = {
  kind: 'idle' | 'working' | 'done' | 'error'
  message: string
}

export function GalleryPage() {
  const { error, isEmpty, isLoading, pets, refetch } = usePets()
  const { clearSelection, selectMany, selectedCount, selectedUrls, toggleSelection } =
    useSelection()
  const [downloadState, setDownloadState] = useState<DownloadState>({
    kind: 'idle',
    message: '',
  })
  const {
    currentPage,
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
  } = useGalleryState({ pets, selectedUrls })

  const handleSelectAllResults = () => {
    selectMany(matchingPets.map((pet) => pet.url))
  }

  const handleDownloadSelected = async () => {
    if (selectedPets.length === 0) {
      return
    }

    setDownloadState({ kind: 'working', message: 'Preparing selected images.' })

    try {
      const result = await downloadPetImages(selectedPets)
      setDownloadState({
        kind: result.failureCount > 0 ? 'error' : 'done',
        message:
          result.failureCount > 0
            ? `${result.successCount} images downloaded. ${result.failureCount} could not be downloaded.`
            : `${result.successCount} images downloaded.`,
      })
    } catch (downloadError) {
      setDownloadState({
        kind: 'error',
        message:
          downloadError instanceof Error
            ? downloadError.message
            : 'The selected images could not be downloaded.',
      })
    }
  }

  return (
    <GallerySurface variants={fadeUp} initial="hidden" animate="visible" exit="exit">
      <ScreenReaderTitle>Select, sort, and download pets</ScreenReaderTitle>
      <Toolbar
        query={query}
        sortOrder={sortOrder}
        resultCount={matchingPets.length}
        pageRange={pageRange}
        selectedSizeLabel={selectedSizeLabel}
        totalCount={pets.length}
        selectedCount={selectedCount}
        isDownloading={downloadState.kind === 'working'}
        onClearSelection={clearSelection}
        onDownloadSelected={handleDownloadSelected}
        onQueryChange={handleQueryChange}
        onSelectAllResults={handleSelectAllResults}
        onSortOrderChange={handleSortOrderChange}
      />

      <AnimatePresence>
        {downloadState.message ? (
          <DownloadNotice
            key={downloadState.message}
            data-kind={downloadState.kind}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            {downloadState.message}
          </DownloadNotice>
        ) : null}
      </AnimatePresence>

      {isLoading ? (
        <StatusView title="Loading pets" message="Fetching the latest gallery from Eulerity." />
      ) : error ? (
        <StatusView
          title="Could not load pets"
          message={error}
          action={
            <RetryButton type="button" onClick={refetch}>
              Try again
            </RetryButton>
          }
        />
      ) : isEmpty ? (
        <StatusView
          title="No pets available"
          message="The Eulerity pet feed returned an empty gallery."
        />
      ) : matchingPets.length === 0 ? (
        <StatusView
          title="No matching pets"
          message="Try a different search term or clear the search box."
        />
      ) : (
        <>
          <PetGrid
            key={`${query}-${sortOrder}-${currentPage}`}
            pets={visiblePets}
            selectedUrls={selectedUrls}
            onTogglePet={toggleSelection}
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageRange={pageRange}
            resultCount={matchingPets.length}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </GallerySurface>
  )
}

const GallerySurface = styled(motion.section)`
  display: grid;
  gap: 28px;
  min-width: 0;
  width: 100%;
`

const ScreenReaderTitle = styled.h1`
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`

const DownloadNotice = styled(motion.p)`
  border: 1px solid var(--line);
  border-radius: 8px;
  color: var(--ink);
  font-weight: 700;
  margin: -12px 0 0;
  padding: 12px 14px;

  &[data-kind='done'] {
    background: #e8f5eb;
    border-color: #bfe4c8;
  }

  &[data-kind='error'] {
    background: #fff1ec;
    border-color: #ffc6b5;
  }

  &[data-kind='working'] {
    background: var(--accent-soft);
    border-color: rgba(30, 64, 255, 0.26);
  }
`

const RetryButton = styled.button`
  background: var(--accent);
  border: 1px solid var(--accent);
  border-radius: 8px;
  color: #ffffff;
  font-weight: 800;
  margin-top: 8px;
  padding: 10px 14px;

  &:hover {
    background: var(--accent-strong);
  }

  &:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 2px;
  }
`
