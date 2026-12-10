const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i

/** Digits only count toward length; allow +, spaces, dashes, parentheses. */
export function normalizePhone(value) {
  return String(value || '').trim()
}

export function phoneDigits(value) {
  return normalizePhone(value).replace(/\D/g, '')
}

export function isValidEmail(value) {
  const email = String(value || '').trim()
  return EMAIL_RE.test(email)
}

export function isValidPhone(value) {
  const raw = normalizePhone(value)
  if (!raw) return false
  if (!/^[+\d][\d\s()./-]*$/.test(raw)) return false
  const digits = phoneDigits(raw)
  return digits.length >= 8 && digits.length <= 15
}

/**
 * Validate national number with a locked dial-code prefix.
 * Returns { ok, phone } where phone is E.164-ish display: "+255 712345678".
 */
export function validateInternationalPhone(dialCode, nationalNumber) {
  const dial = String(dialCode || '').trim()
  if (!/^\+\d{1,4}$/.test(dial)) {
    return { ok: false, phone: '' }
  }
  const local = String(nationalNumber || '')
    .replace(/\D/g, '')
    .replace(/^0+/, '')
  if (!local) return { ok: false, phone: '' }
  // ITU E.164: max 15 digits including country code
  const dialDigits = dial.slice(1)
  const totalDigits = dialDigits.length + local.length
  if (local.length < 6 || local.length > 12 || totalDigits > 15) {
    return { ok: false, phone: '' }
  }
  return { ok: true, phone: `${dial} ${local}` }
}

/**
 * Website validation. Empty fails when required by the caller.
 * Accepts http(s) URLs or domains (auto-https).
 * Returns { ok, normalized, empty } where normalized is the URL to store/send.
 */
export function validateWebsite(value) {
  const raw = String(value || '').trim()
  if (!raw) return { ok: false, normalized: '', empty: true }

  let candidate = raw
  if (!/^https?:\/\//i.test(candidate)) {
    candidate = `https://${candidate}`
  }

  try {
    const url = new URL(candidate)
    if (!/^https?:$/i.test(url.protocol)) return { ok: false, normalized: '', empty: false }
    if (!url.hostname || !url.hostname.includes('.')) return { ok: false, normalized: '', empty: false }
    if (/\s/.test(raw)) return { ok: false, normalized: '', empty: false }
    return { ok: true, normalized: url.toString().replace(/\/$/, ''), empty: false }
  } catch {
    return { ok: false, normalized: '', empty: false }
  }
}
