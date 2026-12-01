const TOKEN_KEY = 'golyt_partner_token'

export function getPartnerToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}

export function setPartnerToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
}

export function clearPartnerAuth() {
  setPartnerToken('')
}

export function partnerAuthHeaders(json = true) {
  const headers = { Accept: 'application/json' }
  if (json) headers['Content-Type'] = 'application/json'
  const token = getPartnerToken()
  if (token) headers.Authorization = `Bearer ${token}`
  return headers
}
