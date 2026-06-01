export const GALLERY_PAGE_SIZE = 8
export const MOBILE_GALLERY_PAGE_SIZE = 3
export const TABLET_GALLERY_PAGE_SIZE = 6

export function paginateItems<T>(items: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize
  return items.slice(start, start + pageSize)
}

export function totalPagesFor(totalItems: number, pageSize: number): number {
  return Math.max(1, Math.ceil(totalItems / pageSize))
}
