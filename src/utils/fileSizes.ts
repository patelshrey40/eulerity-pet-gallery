export function formatFileSize(bytes: number): string {
  if (bytes <= 0) {
    return '0 KB'
  }

  const units = ['B', 'KB', 'MB', 'GB']
  const exponent = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
  const value = bytes / 1024 ** exponent
  const maximumFractionDigits = value >= 10 || exponent === 0 ? 0 : 1

  return `${value.toLocaleString(undefined, { maximumFractionDigits })} ${units[exponent]}`
}

export async function fetchImageSize(url: string): Promise<number | null> {
  const response = await fetch(url, { cache: 'force-cache', method: 'HEAD' })

  if (!response.ok) {
    return null
  }

  const contentLength = response.headers.get('content-length')
  const bytes = contentLength ? Number.parseInt(contentLength, 10) : Number.NaN

  return Number.isFinite(bytes) ? bytes : null
}
