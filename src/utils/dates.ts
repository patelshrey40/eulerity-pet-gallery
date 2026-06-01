const DATE_FORMATTER = new Intl.DateTimeFormat(undefined, {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export function formatCreatedDate(value: string): string {
  const date = parseApiDate(value)
  return date ? DATE_FORMATTER.format(date) : value
}

export function toDateTime(value: string): string | undefined {
  return parseApiDate(value)?.toISOString()
}

export function createdTimestamp(value: string): number {
  return parseApiDate(value)?.getTime() ?? 0
}

export function parseApiDate(value: string): Date | null {
  const date = new Date(value.replace(' UTC ', ' GMT '))
  return Number.isNaN(date.getTime()) ? null : date
}
