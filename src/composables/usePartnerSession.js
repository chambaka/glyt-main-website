import { computed, ref } from 'vue'
import { api } from '../api'
import {
  clearPartnerAuth,
  getPartnerToken,
  partnerAuthHeaders,
  setPartnerToken
} from '../partnerApi'

const token = ref(getPartnerToken())
const partner = ref(null)
const bookings = ref([])

export function usePartnerSession() {
  const signedIn = computed(() => Boolean(token.value))

  function applyAuth(body) {
    token.value = body.token
    partner.value = body.partner
    setPartnerToken(body.token)
  }

  async function register(payload) {
    return api('/api/v1/partner-portal/register', {
      method: 'POST',
      headers: partnerAuthHeaders(),
      body: JSON.stringify(payload)
    })
  }

  async function login(email, password) {
    const body = await api('/api/v1/partner-portal/login', {
      method: 'POST',
      headers: partnerAuthHeaders(),
      body: JSON.stringify({ email, password })
    })
    applyAuth(body)
    await loadBookings()
    return body
  }

  async function forgotPassword(email) {
    return api('/api/v1/partner-portal/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email })
    })
  }

  async function resetPassword(token, password) {
    return api('/api/v1/partner-portal/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, password })
    })
  }

  async function loadMe() {
    if (!token.value) return null
    try {
      partner.value = await api('/api/v1/partner-portal/me', { headers: partnerAuthHeaders(false) })
      return partner.value
    } catch {
      token.value = ''
      partner.value = null
      clearPartnerAuth()
      return null
    }
  }

  async function loadBookings() {
    if (!token.value) {
      bookings.value = []
      return
    }
    bookings.value = await api('/api/v1/partner-portal/bookings', { headers: partnerAuthHeaders(false) })
  }

  async function createBooking(payload) {
    const booking = await api('/api/v1/partner-portal/bookings', {
      method: 'POST',
      headers: partnerAuthHeaders(),
      body: JSON.stringify(payload)
    })
    await loadBookings()
    return booking
  }

  function logout() {
    token.value = ''
    partner.value = null
    bookings.value = []
    clearPartnerAuth()
  }

  return {
    token,
    partner,
    bookings,
    signedIn,
    register,
    login,
    forgotPassword,
    resetPassword,
    loadMe,
    loadBookings,
    createBooking,
    logout
  }
}
