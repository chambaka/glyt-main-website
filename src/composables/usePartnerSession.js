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
const dashboard = ref(null)
const customers = ref([])
const payments = ref([])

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

  function isActivated(row = partner.value) {
    return row?.status === 'ACTIVATED'
  }

  async function login(email, password) {
    const body = await api('/api/v1/partner-portal/login', {
      method: 'POST',
      headers: partnerAuthHeaders(),
      body: JSON.stringify({ email, password })
    })
    applyAuth(body)
    if (isActivated(body.partner)) {
      await loadBookings()
    } else {
      bookings.value = []
      dashboard.value = null
      customers.value = []
      payments.value = []
    }
    return body
  }

  async function uploadLicence(file) {
    const form = new FormData()
    form.append('file', file)
    partner.value = await api('/api/v1/partner-portal/me/licence', {
      method: 'POST',
      headers: partnerAuthHeaders(false),
      body: form
    })
    return partner.value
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
      dashboard.value = null
      customers.value = []
      payments.value = []
      clearPartnerAuth()
      return null
    }
  }

  async function updateProfile(payload) {
    partner.value = await api('/api/v1/partner-portal/me', {
      method: 'PUT',
      headers: partnerAuthHeaders(),
      body: JSON.stringify(payload)
    })
    return partner.value
  }

  async function loadBookings() {
    if (!token.value) {
      bookings.value = []
      return
    }
    bookings.value = await api('/api/v1/partner-portal/bookings', { headers: partnerAuthHeaders(false) })
  }

  async function loadDashboard() {
    if (!token.value) {
      dashboard.value = null
      return null
    }
    dashboard.value = await api('/api/v1/partner-portal/dashboard', {
      headers: partnerAuthHeaders(false)
    })
    return dashboard.value
  }

  async function loadCustomers() {
    if (!token.value) {
      customers.value = []
      return
    }
    customers.value = await api('/api/v1/partner-portal/customers', {
      headers: partnerAuthHeaders(false)
    })
  }

  async function loadPayments() {
    if (!token.value) {
      payments.value = []
      return
    }
    payments.value = await api('/api/v1/partner-portal/payments', {
      headers: partnerAuthHeaders(false)
    })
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
    dashboard.value = null
    customers.value = []
    payments.value = []
    clearPartnerAuth()
  }

  return {
    token,
    partner,
    bookings,
    dashboard,
    customers,
    payments,
    signedIn,
    isActivated,
    register,
    login,
    forgotPassword,
    resetPassword,
    loadMe,
    updateProfile,
    uploadLicence,
    loadBookings,
    loadDashboard,
    loadCustomers,
    loadPayments,
    createBooking,
    logout
  }
}
