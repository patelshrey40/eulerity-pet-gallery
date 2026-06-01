import { createContext } from 'react'

export type SelectionContextValue = {
  selectedCount: number
  selectedUrls: Set<string>
  clearSelection: () => void
  isSelected: (url: string) => boolean
  selectMany: (urls: string[]) => void
  toggleSelection: (url: string) => void
}

export const SelectionContext = createContext<SelectionContextValue | null>(null)
