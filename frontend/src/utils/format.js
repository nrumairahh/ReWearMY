/** Format a number as Malaysian Ringgit, e.g. 25 -> "RM 25", 25.5 -> "RM 25.50". */
export function formatPrice(value) {
  const amount = Number(value)
  if (value === null || value === undefined || Number.isNaN(amount)) return '—'
  return new Intl.NumberFormat('en-MY', {
    style: 'currency',
    currency: 'MYR',
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

/** "Aisyah Rahman" -> "AR". Falls back to "?" for empty names. */
export function getInitials(name) {
  if (!name) return '?'
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const letters = parts.length > 1 ? parts[0][0] + parts[1][0] : parts[0].slice(0, 2)
  return letters.toUpperCase()
}

/** "2026-11-21T08:00:00Z" -> "21 Nov 2026". */
export function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('en-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}
