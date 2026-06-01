import { describe, expect, it } from 'vitest'
import { formatFileSize } from './fileSizes'

describe('formatFileSize', () => {
  it('formats estimated byte totals for the toolbar', () => {
    expect(formatFileSize(0)).toBe('0 KB')
    expect(formatFileSize(1024)).toBe('1 KB')
    expect(formatFileSize(1536)).toBe('1.5 KB')
    expect(formatFileSize(2_621_440)).toBe('2.5 MB')
  })
})
