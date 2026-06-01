import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'
import styled from 'styled-components'
import { buttonTap } from '../utils/animations'

type PaginationProps = {
  currentPage: number
  pageRange: string
  resultCount: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({
  currentPage,
  pageRange,
  resultCount,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null
  }

  const visiblePages = getVisiblePages(currentPage, totalPages)

  return (
    <Nav aria-label="Gallery pagination">
      <ResultCount>
        Showing <strong>{pageRange}</strong> of <strong>{resultCount}</strong> results
      </ResultCount>
      <PageButton
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        whileTap={buttonTap}
      >
        <ChevronLeft size={18} aria-hidden />
        <PageButtonText>Previous</PageButtonText>
      </PageButton>
      <PageNumbers aria-live="polite">
        {visiblePages.map((page) => (
          <PageNumberButton
            key={page}
            type="button"
            aria-current={page === currentPage ? 'page' : undefined}
            onClick={() => onPageChange(page)}
            layout
            whileTap={buttonTap}
          >
            {page}
          </PageNumberButton>
        ))}
      </PageNumbers>
      <PageButton
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        whileTap={buttonTap}
      >
        <PageButtonText>Next</PageButtonText>
        <ChevronRight size={18} aria-hidden />
      </PageButton>
    </Nav>
  )
}

function getVisiblePages(currentPage: number, totalPages: number): number[] {
  if (totalPages <= 3) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  if (currentPage <= 2) {
    return [1, 2, 3]
  }

  if (currentPage >= totalPages - 1) {
    return [totalPages - 2, totalPages - 1, totalPages]
  }

  return [currentPage - 1, currentPage, currentPage + 1]
}

const Nav = styled.nav`
  align-items: center;
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr auto auto auto;
  margin-top: 4px;

  @media (max-width: 760px) {
    display: flex;
    gap: 8px;
    justify-content: center;
  }
`

const PageButton = styled(motion.button)`
  align-items: center;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  color: var(--ink);
  display: inline-flex;
  font-weight: 800;
  gap: 8px;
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

  @media (max-width: 760px) {
    height: 48px;
    justify-content: center;
    min-width: 48px;
    padding: 0;
  }
`

const ResultCount = styled.p`
  color: var(--muted);
  margin: 0;

  strong {
    color: var(--ink);
  }

  @media (max-width: 760px) {
    display: none;
  }
`

const PageNumbers = styled.div`
  display: inline-flex;
  gap: 10px;
`

const PageNumberButton = styled(motion.button)`
  align-items: center;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  color: var(--ink);
  display: inline-flex;
  font-weight: 800;
  height: 48px;
  justify-content: center;
  min-width: 48px;

  &:hover {
    border-color: rgba(30, 64, 255, 0.42);
  }

  &:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 2px;
  }

  &[aria-current='page'] {
    background: var(--petal);
    border-color: var(--petal);
  }
`

const PageButtonText = styled.span`
  @media (max-width: 760px) {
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
