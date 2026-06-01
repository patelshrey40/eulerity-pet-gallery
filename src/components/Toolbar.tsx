import {
  ArrowDownAZ,
  ArrowDownWideNarrow,
  ArrowUpAZ,
  CheckCheck,
  Download,
  Search,
  X,
} from 'lucide-react'
import { motion } from 'motion/react'
import styled from 'styled-components'
import { buttonTap } from '../utils/animations'
import type { SortOrder } from '../utils/pets'

type ToolbarProps = {
  query: string
  sortOrder: SortOrder
  resultCount: number
  pageRange: string
  selectedSizeLabel: string
  totalCount: number
  selectedCount: number
  isDownloading: boolean
  onClearSelection: () => void
  onDownloadSelected: () => void
  onQueryChange: (query: string) => void
  onSelectAllResults: () => void
  onSortOrderChange: (sortOrder: SortOrder) => void
}

export function Toolbar({
  query,
  sortOrder,
  resultCount,
  pageRange,
  selectedSizeLabel,
  totalCount,
  selectedCount,
  isDownloading,
  onClearSelection,
  onDownloadSelected,
  onQueryChange,
  onSelectAllResults,
  onSortOrderChange,
}: ToolbarProps) {
  const SortIcon = sortOrder.startsWith('name')
    ? sortOrder === 'name-asc'
      ? ArrowDownAZ
      : ArrowUpAZ
    : ArrowDownWideNarrow

  return (
    <Bar aria-label="Gallery controls">
      <SearchField>
        <Search size={18} aria-hidden />
        <label htmlFor="pet-search">Search pets</label>
        <input
          id="pet-search"
          type="search"
          placeholder="Search pets by title or description"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </SearchField>

      <SortField>
        <SortIcon size={18} aria-hidden />
        <label htmlFor="pet-sort">Sort</label>
        <select
          id="pet-sort"
          value={sortOrder}
          onChange={(event) => onSortOrderChange(event.target.value as SortOrder)}
        >
          <option value="name-asc">Name A-Z</option>
          <option value="name-desc">Name Z-A</option>
          <option value="date-newest">Date newest first</option>
          <option value="date-oldest">Date oldest first</option>
        </select>
      </SortField>

      <Actions>
        <SelectAllButton
          type="button"
          onClick={onSelectAllResults}
          disabled={resultCount === 0}
          whileTap={buttonTap}
        >
          <CheckCheck size={18} aria-hidden />
          Select all
        </SelectAllButton>
        <PrimaryButton
          type="button"
          onClick={onDownloadSelected}
          disabled={selectedCount === 0 || isDownloading}
          whileTap={buttonTap}
        >
          <Download size={18} aria-hidden />
          <DesktopButtonText>{isDownloading ? 'Downloading' : 'Download selected'}</DesktopButtonText>
          <MobileButtonText>{isDownloading ? 'Downloading' : 'Download'}</MobileButtonText>
        </PrimaryButton>
        <ClearButton
          type="button"
          onClick={onClearSelection}
          disabled={selectedCount === 0}
          whileTap={buttonTap}
        >
          <X size={18} aria-hidden />
          Clear
        </ClearButton>
      </Actions>

      <Meta aria-live="polite">
        <span className="range">
          Showing <strong>{pageRange}</strong> of <strong>{resultCount}</strong> results
        </span>
        <span className="selection">
          <strong>{selectedCount}</strong> selected, <strong>{selectedSizeLabel}</strong>
        </span>
        {resultCount !== totalCount ? <span className="total">from {totalCount} pets</span> : null}
      </Meta>
    </Bar>
  )
}

const Bar = styled.section`
  align-items: center;
  display: grid;
  gap: 12px;
  grid-template-columns: minmax(280px, 1fr) minmax(148px, auto) auto;
  min-width: 0;
  width: 100%;

  @media (max-width: 1160px) {
    grid-template-columns: minmax(0, 1fr) minmax(150px, auto);
  }

  @media (max-width: 679px) {
    gap: 18px 14px;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    max-width: calc(100vw - 40px);
    overflow: hidden;
    width: calc(100vw - 40px);
  }

  @media (max-width: 360px) {
    gap: 16px 10px;
  }
`

const Field = styled.div`
  align-items: center;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  color: var(--muted-strong);
  display: grid;
  gap: 10px;
  min-width: 0;
  min-height: 48px;
  padding: 0 14px;

  &:focus-within {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(30, 64, 255, 0.13);
  }

  label {
    color: var(--muted-strong);
    font-size: 0.78rem;
    font-weight: 800;
    white-space: nowrap;
  }

  input,
  select {
    background: transparent;
    border: 0;
    color: var(--ink);
    min-width: 0;
    outline: 0;
    width: 100%;
  }
`

const SearchField = styled(Field)`
  grid-template-columns: auto minmax(0, 1fr);

  @media (max-width: 1160px) {
    grid-column: 1 / -1;
  }

  @media (max-width: 679px) {
    border-radius: 8px;
    grid-column: 1 / -1;
    min-height: 64px;
    order: 1;
    padding: 0 18px;

    input {
      font-size: 1.15rem;
    }

    svg {
      height: 28px;
      width: 28px;
    }
  }

  label {
    border: 0;
    clip: rect(0 0 0 0);
    height: 1px;
    margin: -1px;
    overflow: hidden;
    padding: 0;
    position: absolute;
    white-space: nowrap;
    width: 1px;
  }
`

const SortField = styled(Field)`
  grid-template-columns: auto auto minmax(0, 1fr);

  select {
    appearance: none;
  }

  @media (max-width: 679px) {
    border-radius: 8px;
    grid-column: 1;
    min-height: 64px;
    order: 2;
    padding: 0 18px;

    label,
    select {
      font-size: 1.12rem;
      font-weight: 900;
    }

    svg {
      height: 24px;
      width: 24px;
    }
  }

  @media (max-width: 360px) {
    gap: 8px;
    padding: 0 12px;

    label,
    select {
      font-size: 0.98rem;
    }
  }
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: flex-end;

  @media (max-width: 1160px) {
    grid-column: 1 / -1;
    justify-content: flex-start;
  }

  @media (max-width: 679px) {
    display: contents;
  }
`

const Button = styled(motion.button)`
  align-items: center;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  color: var(--ink);
  display: inline-flex;
  font-weight: 800;
  gap: 8px;
  min-width: 0;
  min-height: 42px;
  padding: 9px 13px;

  &:hover:not(:disabled) {
    border-color: rgba(30, 64, 255, 0.42);
  }

  &:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 2px;
  }

  &:disabled {
    color: var(--muted);
    opacity: 0.65;
  }
`

const PrimaryButton = styled(Button)`
  background: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
  min-width: 206px;

  &:hover:not(:disabled) {
    background: var(--accent-strong);
    border-color: var(--accent-strong);
  }

  @media (max-width: 679px) {
    grid-column: 2;
    justify-content: center;
    min-height: 64px;
    min-width: 0;
    order: 3;
    padding: 0 14px;
    width: 100%;

    svg {
      flex: 0 0 auto;
      height: 24px;
      width: 24px;
    }
  }

  @media (max-width: 360px) {
    gap: 7px;
    padding: 0 10px;
  }
`

const SelectAllButton = styled(Button)`
  @media (max-width: 679px) {
    background: var(--petal);
    border-color: var(--petal);
    border-radius: 8px;
    grid-column: 2;
    justify-content: center;
    min-height: 48px;
    order: 5;
    padding: 0 14px;
    width: 100%;
  }

  @media (max-width: 360px) {
    padding: 0 10px;
  }
`

const ClearButton = styled(Button)`
  color: var(--muted);

  @media (max-width: 679px) {
    display: none;
  }
`

const Meta = styled.p`
  color: var(--muted);
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  grid-column: 1 / -1;
  margin: -2px 0 0;

  .range {
    display: none;
  }

  strong {
    color: var(--ink);
  }

  @media (max-width: 860px) {
    .range {
      display: inline;
    }
  }

  @media (max-width: 679px) {
    align-items: center;
    display: grid;
    gap: 6px 10px;
    grid-column: 1;
    grid-template-columns: minmax(0, 1fr) auto;
    margin-top: 0;
    order: 4;
    padding-top: 2px;

    .range {
      font-size: 1.02rem;
      line-height: 1.3;
    }

    .selection {
      color: var(--muted);
      grid-column: 1;
      font-size: 1.02rem;
      line-height: 1.3;
    }

    .total {
      display: none;
    }
  }
`

const DesktopButtonText = styled.span`
  @media (max-width: 679px) {
    display: none;
  }
`

const MobileButtonText = styled.span`
  display: none;

  @media (max-width: 679px) {
    display: inline;
  }
`
