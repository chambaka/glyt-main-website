/** Tanzania display locale: day-first dates, 24-hour time, Dar es Salaam zone. */
const LOCALE = 'en-GB'
const TIME_ZONE = 'Africa/Dar_es_Salaam'

const DATE_OPTS = {
  timeZone: TIME_ZONE,
  day: '2-digit',
  month: '2-digit',
  year: 'numeric'
}

const DATETIME_OPTS = {
  ...DATE_OPTS,
  hour: '2-digit',
  minute: '2-digit',
  hour12: false
}

function parseDate(value) {
  if (value == null || value === '') return null
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value
  }

  const raw = String(value).trim()
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    // Date-only: keep calendar day stable (no UTC midnight shift).
    const [y, m, d] = raw.split('-').map(Number)
    return new Date(Date.UTC(y, m - 1, d, 12, 0, 0))
  }

  // APIs may send >3 fractional digits (e.g. .123993149Z); trim for Date.parse.
  const normalized = raw.replace(/(\.\d{3})\d+(?=[Z+-])/, '$1')
  const date = new Date(normalized)
  return Number.isNaN(date.getTime()) ? null : date
}

function tidy(formatted) {
  // en-GB datetime often includes a comma: "20/11/2026, 21:45"
  return formatted.replace(',', '')
}

/** Format ISO / date values as Tanzania "DD/MM/YYYY HH:MM". */
export function formatDateTime(value) {
  const date = parseDate(value)
  if (!date) return value == null || value === '' ? '—' : String(value)
  return tidy(new Intl.DateTimeFormat(LOCALE, DATETIME_OPTS).format(date))
}

/** Format date-only / ISO values as Tanzania "DD/MM/YYYY". */
export function formatDate(value) {
  const date = parseDate(value)
  if (!date) return value == null || value === '' ? '—' : String(value)
  return new Intl.DateTimeFormat(LOCALE, DATE_OPTS).format(date)
}

function pad2(n) {
  return String(n).padStart(2, '0')
}

/** ISO `YYYY-MM-DD` → display `DD/MM/YYYY` (empty stays empty). */
export function isoToDisplayDate(iso) {
  if (!iso) return ''
  const m = String(iso).trim().match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (m) return `${m[3]}/${m[2]}/${m[1]}`
  const formatted = formatDate(iso)
  return formatted === '—' ? '' : formatted
}

/**
 * Parse a Tanzania date string (`DD/MM/YYYY` or `D/M/YYYY`) to ISO `YYYY-MM-DD`.
 * Returns '' if empty, null if invalid.
 */
export function displayToIsoDate(text) {
  if (text == null) return ''
  const raw = String(text).trim()
  if (!raw) return ''

  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const [y, m, d] = raw.split('-').map(Number)
    if (!isValidYmd(y, m, d)) return null
    return `${y}-${pad2(m)}-${pad2(d)}`
  }

  const m = raw.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/)
  if (!m) return null
  const day = Number(m[1])
  const month = Number(m[2])
  const year = Number(m[3])
  if (!isValidYmd(year, month, day)) return null
  return `${year}-${pad2(month)}-${pad2(day)}`
}

function isValidYmd(year, month, day) {
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) return false
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return false
  const dt = new Date(Date.UTC(year, month - 1, day))
  return dt.getUTCFullYear() === year && dt.getUTCMonth() === month - 1 && dt.getUTCDate() === day
}
