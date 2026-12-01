const TOKEN_KEY = 'golyt_customer_token'
const REFRESH_KEY = 'golyt_customer_refresh'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_KEY) || ''
}

export function setAuth(token, refreshToken) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
  if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken)
  else localStorage.removeItem(REFRESH_KEY)
}

export function clearAuth() {
  setAuth('', '')
}

export function authHeaders(json = true) {
  const headers = { Accept: 'application/json' }
  if (json) headers['Content-Type'] = 'application/json'
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`
  return headers
}

export async function api(path, options = {}) {
  let response
  try {
    response = await fetch(path, options)
  } catch {
    throw new Error('Network error — check your connection and try again.')
  }
  const text = await response.text()
  let body = null
  try {
    body = text ? JSON.parse(text) : null
  } catch {
    body = null
  }
  if (!response.ok) {
    const message =
      body?.error ||
      body?.message ||
      (response.status === 502 || response.status === 503
        ? 'Service temporarily unavailable. Please try again.'
        : `Request failed (${response.status})`)
    throw new Error(message)
  }
  return body
}
