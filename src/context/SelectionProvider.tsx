import { useCallback, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { SelectionContext } from './selectionStore'

type SelectionProviderProps = {
  children: ReactNode
}

export function SelectionProvider({ children }: SelectionProviderProps) {
  const [selectedUrls, setSelectedUrls] = useState<Set<string>>(() => new Set())

  const clearSelection = useCallback(() => {
    setSelectedUrls(new Set())
  }, [])

  const isSelected = useCallback((url: string) => selectedUrls.has(url), [selectedUrls])

  const selectMany = useCallback((urls: string[]) => {
    setSelectedUrls((current) => {
      const next = new Set(current)
      urls.forEach((url) => next.add(url))
      return next
    })
  }, [])

  const toggleSelection = useCallback((url: string) => {
    setSelectedUrls((current) => {
      const next = new Set(current)

      if (next.has(url)) {
        next.delete(url)
      } else {
        next.add(url)
      }

      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      selectedCount: selectedUrls.size,
      selectedUrls,
      clearSelection,
      isSelected,
      selectMany,
      toggleSelection,
    }),
    [clearSelection, isSelected, selectMany, selectedUrls, toggleSelection],
  )

  return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>
}
