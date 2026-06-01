import { useContext } from 'react'
import { SelectionContext } from './selectionStore'

export function useSelection() {
  const context = useContext(SelectionContext)

  if (!context) {
    throw new Error('useSelection must be used inside SelectionProvider')
  }

  return context
}
