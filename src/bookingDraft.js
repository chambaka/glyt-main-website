const DRAFT_KEY = 'golyt_booking_draft'
const RETURN_KEY = 'golyt_booking_return'

export function loadBookingDraft() {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function saveBookingDraft(draft) {
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
  } catch {
    // ignore quota / private mode
  }
}

export function clearBookingDraft() {
  try {
    sessionStorage.removeItem(DRAFT_KEY)
    sessionStorage.removeItem(RETURN_KEY)
  } catch {
    // ignore
  }
}

export function markReturnToBooking() {
  try {
    sessionStorage.setItem(RETURN_KEY, '1')
  } catch {
    // ignore
  }
}

export function consumeReturnToBooking() {
  try {
    const flagged = sessionStorage.getItem(RETURN_KEY) === '1'
    if (flagged) sessionStorage.removeItem(RETURN_KEY)
    return flagged
  } catch {
    return false
  }
}

export function hasBookingDraft() {
  const draft = loadBookingDraft()
  return Boolean(draft?.quote || draft?.selectedService)
}
