<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { api } from '../api'
import DateField from '../components/DateField.vue'
import PhoneField from '../components/PhoneField.vue'
import WebsiteField from '../components/WebsiteField.vue'
import { usePartnerSession } from '../composables/usePartnerSession'
import { DEFAULT_DIAL_ISO, dialCodeByIso } from '../dialCodes'
import { DEFAULT_NATIONALITY, NATIONALITY_OPTIONS } from '../nationalities'
import { partnerAuthHeaders } from '../partnerApi'
import { notify } from '../dialog'
import { evaluatePassword } from '../passwordPolicy'
import { isValidEmail, validateInternationalPhone, validateWebsite } from '../validation'

const props = defineProps({
  t: { type: Object, required: true }
})

const {
  signedIn,
  partner,
  bookings,
  dashboard,
  customers,
  payments,
  isActivated,
  register,
  login,
  forgotPassword,
  resetPassword,
  logout,
  loadMe,
  updateProfile,
  uploadLicence,
  loadBookings,
  loadDashboard,
  loadCustomers,
  loadPayments,
  createBooking
} = usePartnerSession()

const mode = ref('login')
const panel = ref('dashboard')
const busy = ref(false)
const licenceBusy = ref(false)
const licenceFile = ref(null)
const licenceInput = ref(null)

const needsLicenceOnboarding = computed(
  () => signedIn.value && partner.value?.status === 'APPROVED'
)
const fullyActivated = computed(() => signedIn.value && isActivated())
const editingSettings = ref(false)
const settingsBusy = ref(false)
const settingsForm = ref({
  displayName: '',
  contactPerson: '',
  phone: '',
  brandPrimary: ''
})
const showPassword = ref(false)
const showForgot = ref(false)
const forgotStep = ref('request')
const forgotBusy = ref(false)
const forgotEmail = ref('')
const resetCode = ref('')
const resetPasswordValue = ref('')
const showResetPassword = ref(false)
const payment = ref(null)
const trackCode = ref('')

const authForm = ref({
  legalName: '',
  country: DEFAULT_DIAL_ISO,
  contactPerson: '',
  email: '',
  phoneIso: DEFAULT_DIAL_ISO,
  phoneNational: '',
  website: '',
  registrationDetails: '',
  password: ''
})

const resetEval = computed(() =>
  evaluatePassword(resetPasswordValue.value, {
    email: (forgotEmail.value || authForm.value.email || '').trim(),
    name: authForm.value.legalName || ''
  })
)

const registerPasswordEval = computed(() =>
  evaluatePassword(authForm.value.password || '', {
    email: (authForm.value.email || '').trim(),
    name: `${authForm.value.legalName || ''} ${authForm.value.contactPerson || ''}`.trim()
  })
)

watch(mode, () => {
  showForgot.value = false
  forgotStep.value = 'request'
  showPassword.value = false
})

function validationCopy() {
  return props.t.partnerAccess || {}
}

async function showValidation(message) {
  const copy = validationCopy()
  await notify.warn(message, { title: copy.validationTitle || 'Check your details' })
}

async function validateRegisterForm() {
  const copy = validationCopy()
  const form = authForm.value
  const businessName = (form.legalName || '').trim()
  const contactPerson = (form.contactPerson || '').trim()
  const email = (form.email || '').trim()
  const phoneIso = form.phoneIso || DEFAULT_DIAL_ISO
  const dial = dialCodeByIso(phoneIso)?.dial || '+255'
  const phoneCheck = validateInternationalPhone(dial, form.phoneNational)
  const password = form.password || ''
  const websiteCheck = validateWebsite(form.website)

  if (!businessName) {
    await showValidation(copy.missingBusinessName || 'Please enter your business name.')
    return null
  }
  if (!contactPerson) {
    await showValidation(copy.missingContact || 'Please enter the primary contact person.')
    return null
  }
  if (!email) {
    await showValidation(copy.missingEmail || 'Please enter a business email address.')
    return null
  }
  if (!isValidEmail(email)) {
    await showValidation(copy.invalidEmail || 'Please enter a valid email address.')
    return null
  }
  if (!(form.phoneNational || '').trim()) {
    await showValidation(copy.missingPhone || 'Please enter a phone or WhatsApp number.')
    return null
  }
  if (!phoneCheck.ok) {
    await showValidation(copy.invalidPhone || 'Please enter a valid phone number.')
    return null
  }
  if (!(form.website || '').trim()) {
    await showValidation(copy.missingWebsite || 'Please enter your business website.')
    return null
  }
  if (!websiteCheck.ok) {
    await showValidation(copy.invalidWebsite || 'Please enter a valid website.')
    return null
  }
  if (!password) {
    await showValidation(copy.missingPassword || 'Please create a password for your partner account.')
    return null
  }
  if (!registerPasswordEval.value.valid) {
    await showValidation(
      registerPasswordEval.value.firstError ||
        copy.weakPassword ||
        'Please choose a stronger password that meets the requirements.'
    )
    return null
  }

  return {
    legalName: businessName,
    country: phoneIso || form.country || DEFAULT_DIAL_ISO,
    contactPerson,
    email,
    phone: phoneCheck.phone,
    password,
    website: websiteCheck.normalized,
    registrationDetails: websiteCheck.normalized
      ? `Website: ${websiteCheck.normalized}`
      : form.registrationDetails || ''
  }
}

async function validateLoginForm() {
  const copy = validationCopy()
  const email = (authForm.value.email || '').trim()
  const password = authForm.value.password || ''

  if (!email) {
    await showValidation(copy.missingLoginEmail || 'Please enter your partner email to sign in.')
    return null
  }
  if (!isValidEmail(email)) {
    await showValidation(copy.invalidEmail || 'Please enter a valid email address.')
    return null
  }
  if (!password) {
    await showValidation(copy.missingLoginPassword || 'Please enter your password to sign in.')
    return null
  }
  return { email, password }
}

const bookingForm = ref({
  travellerFullName: '',
  travellerPhone: '',
  travellerEmail: '',
  travellerNationality: DEFAULT_NATIONALITY,
  travellerPassportNumber: '',
  bagCount: 1,
  estimatedWeightKgPerBag: null,
  internationalArrivalFlight: '',
  kiaArrivalDate: '',
  zanzibarTravelDate: '',
  zanzibarDepartureDate: '',
  zanzibarFlight: '',
  tourOperator: '',
  bookingReference: '',
  zanzibarHotel: '',
  notes: '',
  countryOfResidence: '',
  termsAccepted: false,
  personalEffectsDeclared: false,
  packageMode: 'INCLUDED',
  guestFacingAmountMinor: null
})

const wholesaleHint = computed(() => {
  const rate = partner.value?.wholesaleRateMinor
  if (rate == null) return 'Business Partner rate pending assignment.'
  const currency = partner.value?.currency || 'USD'
  return `Business Partner rate: ${currency} ${(Number(rate) / 100).toFixed(2)} per bag`
})

const wholesalePreview = computed(() => {
  const rate = partner.value?.wholesaleRateMinor
  if (rate == null) return null
  const bags = Math.max(1, Number(bookingForm.value.bagCount) || 1)
  const currency = partner.value?.currency || 'USD'
  const totalMinor = Number(rate) * bags
  const guestFacing = bookingForm.value.guestFacingAmountMinor
  return {
    bags,
    perBag: money(rate, currency),
    wholesaleTotal: money(totalMinor, currency),
    guestFacing:
      guestFacing != null && guestFacing !== '' && Number.isFinite(Number(guestFacing))
        ? money(Number(guestFacing), currency)
        : null
  }
})

const reportsSummary = computed(() => {
  const paid = dashboard.value?.paidBookingCount ?? 0
  const total = dashboard.value?.bookingCount ?? 0
  const bags = dashboard.value?.bagEstimate ?? 0
  const revenue = money(dashboard.value?.totalPaidMinor, partner.value?.currency || 'USD')
  return { paid, total, bags, revenue }
})

const partnerTitle = computed(
  () => partner.value?.displayName || partner.value?.legalName || 'Partner portal'
)

const headerStyle = computed(() => {
  const color = partner.value?.brandPrimary
  if (!color) return undefined
  return { borderTopColor: color, borderTopWidth: '4px', borderTopStyle: 'solid' }
})

const navItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'bookings', label: 'Bookings' },
  { id: 'create', label: 'Create' },
  { id: 'customers', label: 'Customers' },
  { id: 'tracking', label: 'Tracking' },
  { id: 'revenue', label: 'Revenue' },
  { id: 'reports', label: 'Reports' },
  { id: 'settings', label: 'Settings' }
]

const visibleNavItems = computed(() => (fullyActivated.value ? navItems : []))

async function refreshPanel(name) {
  if (!signedIn.value || !fullyActivated.value) return
  if (name === 'dashboard' || name === 'reports') await loadDashboard()
  if (name === 'bookings') await loadBookings()
  if (name === 'customers') await loadCustomers()
  if (name === 'revenue') await loadPayments()
}

function onLicencePicked(event) {
  licenceFile.value = event.target.files?.[0] || null
}

async function submitLicence() {
  if (!licenceFile.value) {
    await notify.warn('Choose a PDF, JPEG, or PNG business licence file.')
    return
  }
  licenceBusy.value = true
  try {
    await uploadLicence(licenceFile.value)
    licenceFile.value = null
    if (licenceInput.value) licenceInput.value.value = ''
    await notify.success('Business licence submitted for GoLyt review.')
  } catch (err) {
    await notify.error(err.message || 'Upload failed.', { title: 'Licence upload failed' })
  } finally {
    licenceBusy.value = false
  }
}

watch(panel, (name) => {
  refreshPanel(name)
})

function readPartnerTab() {
  const raw = (window.location.hash || '').replace(/^#\/?/, '')
  const query = raw.includes('?') ? raw.slice(raw.indexOf('?') + 1) : ''
  return new URLSearchParams(query).get('tab')
}

onMounted(async () => {
  const tab = readPartnerTab()
  if (tab === 'login') mode.value = 'login'
  if (tab === 'new' || tab === 'register') mode.value = 'register'

  if (signedIn.value) {
    await loadMe()
    if (signedIn.value && fullyActivated.value) {
      await refreshPanel(panel.value)
      if (panel.value !== 'bookings') await loadBookings()
    }
  }
})

async function submitAuth() {
  if (mode.value === 'register') {
    const payload = await validateRegisterForm()
    if (!payload) return
    busy.value = true
    try {
      await register(payload)
      mode.value = 'login'
      await notify.success(
        'Partner application submitted. The GoLyt team will follow up after review.',
        { title: 'Application received' }
      )
    } catch (err) {
      await notify.error(err.message || 'Something went wrong.', { title: 'Application failed' })
    } finally {
      busy.value = false
    }
    return
  }

  const credentials = await validateLoginForm()
  if (!credentials) return
  busy.value = true
  try {
    await login(credentials.email, credentials.password)
    if (fullyActivated.value) {
      panel.value = 'dashboard'
      await loadDashboard()
      await notify.success('Signed in to the partner portal.')
    } else {
      panel.value = 'onboarding'
      await notify.success('Signed in. Upload your business licence to continue activation.')
    }
  } catch (err) {
    await notify.error(err.message || 'Something went wrong.', { title: 'Sign in failed' })
  } finally {
    busy.value = false
  }
}

function openForgot() {
  showForgot.value = !showForgot.value
  if (showForgot.value) {
    forgotStep.value = 'request'
    forgotEmail.value = authForm.value.email
    resetCode.value = ''
    resetPasswordValue.value = ''
  }
}

async function sendResetEmail() {
  forgotBusy.value = true
  try {
    const body = await forgotPassword((forgotEmail.value || authForm.value.email).trim())
    const showToken = import.meta.env.DEV && body.resetToken
    await notify.success(
      showToken
        ? `${body.message}\n\nLocal email code: ${body.resetToken}`
        : body.message,
      { title: 'Email reset' }
    )
    forgotStep.value = 'code'
  } catch (err) {
    await notify.error(err.message || 'Could not send reset email.', { title: 'Email reset' })
  } finally {
    forgotBusy.value = false
  }
}

function continueWithCode() {
  if (!resetCode.value.trim()) {
    notify.warn('Enter the email code to continue.', { title: 'Email code' })
    return
  }
  forgotStep.value = 'password'
}

async function applyReset() {
  if (!resetEval.value.valid) {
    await notify.warn(resetEval.value.firstError, { title: 'Password requirements' })
    return
  }
  forgotBusy.value = true
  try {
    const body = await resetPassword(resetCode.value.trim(), resetPasswordValue.value)
    await notify.success(body.message, { title: 'Password updated' })
    showForgot.value = false
    forgotStep.value = 'request'
    authForm.value.password = ''
    mode.value = 'login'
  } catch (err) {
    await notify.error(err.message || 'Could not update password.', { title: 'Password updated' })
  } finally {
    forgotBusy.value = false
  }
}

function money(amountMinor, currency = 'USD') {
  if (amountMinor == null) return '—'
  return `${currency} ${(Number(amountMinor) / 100).toFixed(2)}`
}

async function submitBooking() {
  payment.value = null
  const form = bookingForm.value
  const required = [
    [form.travellerFullName, 'Please enter the traveller full name.'],
    [form.travellerEmail, 'Please enter the traveller email.'],
    [form.travellerPhone, 'Please enter the traveller phone number.'],
    [form.travellerPassportNumber, 'Please enter the traveller passport number.'],
    [form.internationalArrivalFlight, 'Please enter the international arrival flight.'],
    [form.kiaArrivalDate, 'Please choose the KIA arrival date.'],
    [form.zanzibarTravelDate, 'Please choose the Zanzibar travel date.'],
    [form.zanzibarDepartureDate, 'Please choose the Zanzibar departure date.'],
    [form.zanzibarHotel, 'Please enter the Zanzibar hotel.']
  ]
  for (const [value, message] of required) {
    if (!(String(value || '').trim())) {
      await notify.warn(message, { title: 'Check your details' })
      return
    }
  }
  if (!isValidEmail(form.travellerEmail)) {
    await notify.warn('Please enter a valid traveller email address.', { title: 'Check your details' })
    return
  }
  if (!form.termsAccepted || !form.personalEffectsDeclared) {
    await notify.warn('Accept terms and personal-effects declaration to continue.', {
      title: 'Check your details'
    })
    return
  }
  busy.value = true
  try {
    const weight = Number(bookingForm.value.estimatedWeightKgPerBag)
    const guestFacingRaw = bookingForm.value.guestFacingAmountMinor
    const guestFacing =
      guestFacingRaw === '' || guestFacingRaw == null ? null : Number(guestFacingRaw)
    const booking = await createBooking({
      ...bookingForm.value,
      estimatedBagCount: bookingForm.value.bagCount,
      estimatedWeightKgPerBag: Number.isFinite(weight) && weight > 0 ? weight : null,
      guestFacingAmountMinor: Number.isFinite(guestFacing) ? guestFacing : null,
      guestFacingCurrency:
        Number.isFinite(guestFacing) ? partner.value?.currency || 'USD' : null
    })
    payment.value = await api('/api/v1/payments/initiate', {
      method: 'POST',
      headers: partnerAuthHeaders(),
      body: JSON.stringify({
        provider: 'CARD',
        bookingId: booking.id,
        quotationId: booking.quotationId,
        idempotencyKey: `partner-${booking.id}-${booking.quotationId}-CARD`
      })
    })
    if (payment.value.checkoutUrl) {
      const completed = await api(`${payment.value.checkoutUrl.replace(/^https?:\/\/[^/]+/, '')}`, {
        method: 'POST',
        headers: partnerAuthHeaders()
      }).catch(async () =>
        api(`/api/v1/payments/sandbox/complete?paymentId=${payment.value.id}&ref=${encodeURIComponent(payment.value.externalRef || '')}`)
      )
      payment.value = completed.payment || completed
    }
    panel.value = 'bookings'
    await loadBookings()
    await loadDashboard()
    await notify.success(
      `Payment ${payment.value?.status || 'started'} · ${payment.value?.currency || ''} ${payment.value?.amountMinor != null ? (payment.value.amountMinor / 100).toFixed(2) : ''}`.trim(),
      { title: 'Booking created' }
    )
  } catch (err) {
    await notify.error(err.message || 'Could not create booking.')
  } finally {
    busy.value = false
  }
}

function openTracking() {
  const code = trackCode.value.trim()
  window.location.hash = code ? `#/track/${encodeURIComponent(code)}` : '#/track'
}

function signOut() {
  logout()
  mode.value = 'login'
  panel.value = 'dashboard'
  payment.value = null
  editingSettings.value = false
}

function startEditSettings() {
  settingsForm.value = {
    displayName: partner.value?.displayName || partner.value?.legalName || '',
    contactPerson: partner.value?.contactPerson || '',
    phone: partner.value?.phone || '',
    brandPrimary: partner.value?.brandPrimary || ''
  }
  editingSettings.value = true
}

function cancelEditSettings() {
  editingSettings.value = false
}

async function saveSettings() {
  const displayName = settingsForm.value.displayName.trim()
  const contactPerson = settingsForm.value.contactPerson.trim()
  const phone = settingsForm.value.phone.trim()
  if (!displayName) {
    await notify.warn('Please enter a display name.', { title: 'Check your details' })
    return
  }
  if (!contactPerson) {
    await notify.warn('Please enter the primary contact person.', { title: 'Check your details' })
    return
  }
  if (!phone) {
    await notify.warn('Please enter a phone number.', { title: 'Check your details' })
    return
  }
  settingsBusy.value = true
  try {
    await updateProfile({
      displayName,
      contactPerson,
      phone,
      brandPrimary: settingsForm.value.brandPrimary.trim() || null
    })
    editingSettings.value = false
    await notify.success('Partner profile updated.')
  } catch (err) {
    await notify.error(err.message || 'Could not update settings.')
  } finally {
    settingsBusy.value = false
  }
}
</script>

<template>
  <section class="section partner-page page-enter">
    <header class="partner-hero">
      <p class="partner-kicker">{{ t.partnerAccess?.kicker || 'BUSINESS PARTNERS' }}</p>
      <h2>{{ t.partnerAccess?.title || 'Business Partner Dashboard' }}</h2>
      <p class="lead">
        {{ t.partnerAccess?.lead || 'Access your GoLyt partner dashboard to manage bookings, track luggage, and view performance.' }}
      </p>
    </header>

    <div v-if="!signedIn" class="auth-shell partner-auth">
      <div class="auth-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          :aria-selected="mode === 'register'"
          :class="{ on: mode === 'register' }"
          @click="mode = 'register'"
        >
          {{ t.partnerAccess?.tabNew || 'New Partner' }}
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="mode === 'login'"
          :class="{ on: mode === 'login' }"
          @click="mode = 'login'"
        >
          {{ t.partnerAccess?.tabLogin || 'Partner Login' }}
        </button>
      </div>

      <form class="auth-card" novalidate @submit.prevent="submitAuth">
        <template v-if="mode === 'register'">
          <label>{{ t.partnerAccess?.businessName || 'Business name' }}</label>
          <input v-model="authForm.legalName" required />
          <label>{{ t.partnerAccess?.primaryContact || 'Primary contact' }}</label>
          <input v-model="authForm.contactPerson" required />
          <label>{{ t.partnerAccess?.email || 'Email' }}</label>
          <input v-model="authForm.email" type="email" required autocomplete="username" />
          <label>{{ t.partnerAccess?.phone || 'Phone' }}</label>
          <PhoneField
            id="partner-phone"
            v-model="authForm.phoneNational"
            v-model:iso="authForm.phoneIso"
            required
            :placeholder="t.partnerAccess?.phonePlaceholder || '712 345 678'"
          />
          <label>{{ t.partnerAccess?.website || 'Website' }}</label>
          <WebsiteField
            id="partner-website"
            v-model="authForm.website"
            required
            :placeholder="t.partnerAccess?.websitePlaceholder || 'www.company.com'"
          />
          <label>{{ t.partnerAccess?.password || 'Password' }}</label>
          <div class="password-field">
            <input
              v-model="authForm.password"
              :type="showPassword ? 'text' : 'password'"
              required
              autocomplete="new-password"
            />
            <button
              class="password-toggle"
              type="button"
              :aria-label="showPassword ? (t.partnerAccess?.hidePassword || 'Hide password') : (t.partnerAccess?.showPassword || 'Show password')"
              :aria-pressed="showPassword"
              @click="showPassword = !showPassword"
            >
              <svg v-if="!showPassword" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 5c5.2 0 9.3 3.4 10.5 7-1.2 3.6-5.3 7-10.5 7S2.7 15.6 1.5 12C2.7 8.4 6.8 5 12 5zm0 2.2c-3.9 0-7.1 2.5-8.2 4.8 1.1 2.3 4.3 4.8 8.2 4.8s7.1-2.5 8.2-4.8C19.1 9.7 15.9 7.2 12 7.2zm0 1.6a3.2 3.2 0 110 6.4 3.2 3.2 0 010-6.4zm0 1.7a1.5 1.5 0 100 3 1.5 1.5 0 000-3z"
                  fill="currentColor"
                />
              </svg>
              <svg v-else viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M3.3 3.3a1 1 0 011.4 0l16 16a1 1 0 01-1.4 1.4l-2.5-2.5C14.9 19 13.5 19.2 12 19.2c-5.2 0-9.3-3.4-10.5-7 0.5-1.5 1.5-2.9 2.8-4L3.3 4.7a1 1 0 010-1.4zM12 6.8c1.1 0 2.1.2 3 .6l-1.6 1.6a3.2 3.2 0 00-3.2 3.2l-1.6 1.6A5.2 5.2 0 0112 6.8zm8.7 1.5c1.1 1 1.9 2.2 2.3 3.7-1.2 3.6-5.3 7-10.5 7-.9 0-1.8-.1-2.6-.3l1.7-1.7c.3 0 .6.1.9.1a5.2 5.2 0 005.2-5.2c0-.3 0-.6-.1-.9l3.1-3.1z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
          <ul v-if="authForm.password" class="pwd-rules" aria-label="Password requirements">
            <li
              v-for="rule in registerPasswordEval.rules"
              :key="rule.id"
              :class="{ met: rule.met }"
            >
              {{ rule.label }}
            </li>
          </ul>
        </template>

        <template v-else>
          <label>{{ t.partnerAccess?.email || 'Email' }}</label>
          <input v-model="authForm.email" type="email" required autocomplete="username" />

          <label>{{ t.partnerAccess?.password || 'Password' }}</label>
          <div class="password-field">
            <input
              v-model="authForm.password"
              :type="showPassword ? 'text' : 'password'"
              required
              autocomplete="current-password"
            />
            <button
              class="password-toggle"
              type="button"
              :aria-label="showPassword ? (t.partnerAccess?.hidePassword || 'Hide password') : (t.partnerAccess?.showPassword || 'Show password')"
              :aria-pressed="showPassword"
              @click="showPassword = !showPassword"
            >
              <svg v-if="!showPassword" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 5c5.2 0 9.3 3.4 10.5 7-1.2 3.6-5.3 7-10.5 7S2.7 15.6 1.5 12C2.7 8.4 6.8 5 12 5zm0 2.2c-3.9 0-7.1 2.5-8.2 4.8 1.1 2.3 4.3 4.8 8.2 4.8s7.1-2.5 8.2-4.8C19.1 9.7 15.9 7.2 12 7.2zm0 1.6a3.2 3.2 0 110 6.4 3.2 3.2 0 010-6.4zm0 1.7a1.5 1.5 0 100 3 1.5 1.5 0 000-3z"
                  fill="currentColor"
                />
              </svg>
              <svg v-else viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M3.3 3.3a1 1 0 011.4 0l16 16a1 1 0 01-1.4 1.4l-2.5-2.5C14.9 19 13.5 19.2 12 19.2c-5.2 0-9.3-3.4-10.5-7 0.5-1.5 1.5-2.9 2.8-4L3.3 4.7a1 1 0 010-1.4zM12 6.8c1.1 0 2.1.2 3 .6l-1.6 1.6a3.2 3.2 0 00-3.2 3.2l-1.6 1.6A5.2 5.2 0 0112 6.8zm8.7 1.5c1.1 1 1.9 2.2 2.3 3.7-1.2 3.6-5.3 7-10.5 7-.9 0-1.8-.1-2.6-.3l1.7-1.7c.3 0 .6.1.9.1a5.2 5.2 0 005.2-5.2c0-.3 0-.6-.1-.9l3.1-3.1z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
        </template>

        <div class="auth-actions-row">
          <button class="auth-submit" type="submit" :disabled="busy">
            {{
              busy
                ? (t.partnerAccess?.submitting || 'Please wait…')
                : mode === 'register'
                  ? (t.partnerAccess?.submitApplication || 'Submit Partner Application')
                  : (t.partnerAccess?.signIn || 'Sign in')
            }}
          </button>
          <button
            v-if="mode === 'login'"
            class="forgot-link"
            type="button"
            @click="openForgot"
          >
            {{ t.partnerAccess?.forgot || 'Forgot password?' }}
          </button>
        </div>

        <div v-if="mode === 'login' && showForgot" class="forgot-panel">
          <template v-if="forgotStep === 'request'">
            <label>Email for reset</label>
            <input v-model="forgotEmail" type="email" :placeholder="authForm.email" />
            <p class="muted tiny">We send a short code to this email address.</p>
            <button class="auth-submit secondary" type="button" :disabled="forgotBusy" @click="sendResetEmail">
              {{ forgotBusy ? 'Sending…' : 'Send email code' }}
            </button>
          </template>
          <template v-else-if="forgotStep === 'code'">
            <label>Email code</label>
            <input
              v-model="resetCode"
              type="text"
              inputmode="text"
              autocomplete="one-time-code"
              maxlength="8"
              placeholder="5-character code"
            />
            <p class="muted tiny">Enter the code from your email, then set a new password.</p>
            <div class="auth-actions-row">
              <button class="auth-submit" type="button" @click="continueWithCode">Continue</button>
              <button class="forgot-link" type="button" :disabled="forgotBusy" @click="sendResetEmail">
                Resend email
              </button>
            </div>
          </template>
          <template v-else>
            <label>New password</label>
            <div class="password-field">
              <input
                v-model="resetPasswordValue"
                :type="showResetPassword ? 'text' : 'password'"
                autocomplete="new-password"
              />
              <button
                class="password-toggle"
                type="button"
                :aria-label="showResetPassword ? 'Hide password' : 'Show password'"
                :aria-pressed="showResetPassword"
                @click="showResetPassword = !showResetPassword"
              >
                <svg v-if="!showResetPassword" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M12 5c5.2 0 9.3 3.4 10.5 7-1.2 3.6-5.3 7-10.5 7S2.7 15.6 1.5 12C2.7 8.4 6.8 5 12 5zm0 2.2c-3.9 0-7.1 2.5-8.2 4.8 1.1 2.3 4.3 4.8 8.2 4.8s7.1-2.5 8.2-4.8C19.1 9.7 15.9 7.2 12 7.2zm0 1.6a3.2 3.2 0 110 6.4 3.2 3.2 0 010-6.4zm0 1.7a1.5 1.5 0 100 3 1.5 1.5 0 000-3z"
                    fill="currentColor"
                  />
                </svg>
                <svg v-else viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M3.3 3.3a1 1 0 011.4 0l16 16a1 1 0 01-1.4 1.4l-2.5-2.5C14.9 19 13.5 19.2 12 19.2c-5.2 0-9.3-3.4-10.5-7 0.5-1.5 1.5-2.9 2.8-4L3.3 4.7a1 1 0 010-1.4zM12 6.8c1.1 0 2.1.2 3 .6l-1.6 1.6a3.2 3.2 0 00-3.2 3.2l-1.6 1.6A5.2 5.2 0 0112 6.8zm8.7 1.5c1.1 1 1.9 2.2 2.3 3.7-1.2 3.6-5.3 7-10.5 7-.9 0-1.8-.1-2.6-.3l1.7-1.7c.3 0 .6.1.9.1a5.2 5.2 0 005.2-5.2c0-.3 0-.6-.1-.9l3.1-3.1z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>
            <ul class="pwd-rules" aria-label="Password requirements">
              <li
                v-for="rule in resetEval.rules"
                :key="rule.id"
                :class="{ met: rule.met }"
              >
                {{ rule.label }}
              </li>
            </ul>
            <div class="auth-actions-row">
              <button class="auth-submit" type="button" :disabled="forgotBusy || !resetEval.valid" @click="applyReset">
                {{ forgotBusy ? 'Saving…' : 'Set new password' }}
              </button>
              <button class="forgot-link" type="button" @click="forgotStep = 'code'">
                Back to email code
              </button>
            </div>
          </template>
        </div>
      </form>
      <p v-if="mode === 'login'" class="partner-note muted tiny">
        {{ t.partnerAccess?.note || 'For approved GoLyt business partners.' }}
      </p>
    </div>

    <div v-else class="partner-dash" :style="headerStyle">
      <div class="partner-summary">
        <div>
          <strong>{{ partnerTitle }}</strong>
          <p class="muted">{{ partner?.email }} · referral <code>{{ partner?.referralCode }}</code></p>
          <p v-if="fullyActivated" class="muted">{{ wholesaleHint }}</p>
          <p v-else class="muted">Status {{ partner?.status }} · licence {{ partner?.licenceStatus || 'NONE' }}</p>
        </div>
        <div class="partner-actions">
          <button
            v-for="item in visibleNavItems"
            :key="item.id"
            type="button"
            :class="{ ghost: panel !== item.id }"
            @click="panel = item.id"
          >
            {{ item.label }}
          </button>
          <button class="ghost" type="button" @click="signOut">Sign out</button>
        </div>
      </div>

      <div v-if="needsLicenceOnboarding" class="cardish licence-onboarding">
        <h3>Business licence required</h3>
        <p class="muted">
          Your account is approved for sign-in. Upload a clear PDF, JPEG, or PNG of your business licence.
          GoLyt will review it before full portal access is activated.
        </p>

        <div v-if="partner?.licenceStatus === 'REJECTED'" class="licence-reject">
          <strong>Licence rejected</strong>
          <p>{{ partner.licenceRejectionReason || 'Please upload a clearer document and try again.' }}</p>
        </div>
        <div v-else-if="partner?.licenceStatus === 'SUBMITTED'" class="licence-pending">
          <strong>Licence under review</strong>
          <p class="muted">
            {{ partner.licenceFileName || 'Your file' }} was submitted
            {{ partner.licenceUploadedAt ? ` on ${partner.licenceUploadedAt}` : '' }}.
            You can replace it with a new upload if needed.
          </p>
        </div>

        <label class="field">
          <span>Business licence file</span>
          <input
            ref="licenceInput"
            type="file"
            accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
            :disabled="licenceBusy"
            @change="onLicencePicked"
          />
        </label>
        <div class="auth-actions-row">
          <button
            class="auth-submit"
            type="button"
            :disabled="licenceBusy || !licenceFile"
            @click="submitLicence"
          >
            {{ licenceBusy ? 'Uploading…' : partner?.licenceStatus === 'SUBMITTED' ? 'Replace licence' : 'Upload licence' }}
          </button>
        </div>
      </div>

      <template v-if="fullyActivated">
      <p v-if="payment" class="muted">Payment {{ payment.status }} · {{ payment.currency }} {{ (payment.amountMinor / 100).toFixed(2) }}</p>

      <div v-if="panel === 'dashboard'" class="cardish">
        <h3>Dashboard</h3>
        <div class="kpi-grid">
          <div class="kpi">
            <span class="muted tiny">Bookings</span>
            <strong>{{ dashboard?.bookingCount ?? '—' }}</strong>
          </div>
          <div class="kpi">
            <span class="muted tiny">Paid bookings</span>
            <strong>{{ dashboard?.paidBookingCount ?? '—' }}</strong>
          </div>
          <div class="kpi">
            <span class="muted tiny">Bag estimate</span>
            <strong>{{ dashboard?.bagEstimate ?? '—' }}</strong>
          </div>
          <div class="kpi">
            <span class="muted tiny">Total paid</span>
            <strong>{{ money(dashboard?.totalPaidMinor, partner?.currency || 'USD') }}</strong>
          </div>
        </div>
      </div>

      <div v-else-if="panel === 'bookings'" class="cardish">
        <h3>Your bookings</h3>
        <p v-if="!bookings.length" class="muted">No partner bookings yet.</p>
        <ul v-else class="partner-booking-list">
          <li v-for="row in bookings" :key="row.id">
            <strong>{{ row.bookingNumber }}</strong>
            <span>{{ row.customerName }}</span>
            <span>{{ row.status }}</span>
            <span>{{ row.zanzibarHotel }}</span>
          </li>
        </ul>
      </div>

      <div v-else-if="panel === 'customers'" class="cardish">
        <h3>Customers</h3>
        <p v-if="!customers.length" class="muted">No travellers on partner bookings yet.</p>
        <ul v-else class="partner-booking-list">
          <li v-for="row in customers" :key="row.id">
            <strong>{{ row.name }}</strong>
            <span>{{ row.email }}</span>
            <span>{{ row.phone }}</span>
          </li>
        </ul>
      </div>

      <div v-else-if="panel === 'tracking'" class="cardish">
        <h3>Tracking</h3>
        <p class="muted">Open public bag tracking for a guest (bag code optional).</p>
        <label>Bag code</label>
        <input v-model="trackCode" placeholder="Optional bag code" />
        <div class="auth-actions-row">
          <button type="button" @click="openTracking">Open tracking</button>
          <a class="forgot-link" href="#/track">Go to #/track</a>
        </div>
      </div>

      <div v-else-if="panel === 'revenue'" class="cardish">
        <h3>Revenue</h3>
        <p v-if="!payments.length" class="muted">No payments recorded yet.</p>
        <ul v-else class="partner-booking-list">
          <li v-for="row in payments" :key="row.id">
            <strong>{{ row.bookingNumber || `#${row.id}` }}</strong>
            <span>{{ row.status }}</span>
            <span>{{ money(row.amountMinor, row.currency) }}</span>
            <span>{{ row.paidAt || row.createdAt }}</span>
          </li>
        </ul>
      </div>

      <div v-else-if="panel === 'reports'" class="cardish">
        <h3>Reports</h3>
        <p class="muted">Summary of partner booking activity. Export tools will follow in a later release.</p>
        <div class="kpi-grid">
          <div class="kpi">
            <span class="muted tiny">Total bookings</span>
            <strong>{{ reportsSummary.total }}</strong>
          </div>
          <div class="kpi">
            <span class="muted tiny">Paid</span>
            <strong>{{ reportsSummary.paid }}</strong>
          </div>
          <div class="kpi">
            <span class="muted tiny">Bag estimate</span>
            <strong>{{ reportsSummary.bags }}</strong>
          </div>
          <div class="kpi">
            <span class="muted tiny">Revenue</span>
            <strong>{{ reportsSummary.revenue }}</strong>
          </div>
        </div>
        <div class="auth-actions-row" style="margin-top: 1rem">
          <button type="button" class="ghost" disabled title="Coming soon">Export CSV (soon)</button>
        </div>
      </div>

      <div v-else-if="panel === 'settings'" class="cardish">
        <div class="settings-head">
          <h3>Settings</h3>
          <button
            v-if="!editingSettings"
            type="button"
            class="icon-edit"
            title="Edit profile"
            aria-label="Edit profile"
            @click="startEditSettings"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M4 17.25V20h2.75L17.8 8.95l-2.75-2.75L4 17.25zM20.7 7.04a.996.996 0 000-1.41l-2.34-2.34a.996.996 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>

        <form v-if="editingSettings" class="settings-edit" novalidate @submit.prevent="saveSettings">
          <label>Display name</label>
          <input v-model="settingsForm.displayName" required maxlength="160" />
          <label>Contact person</label>
          <input v-model="settingsForm.contactPerson" required />
          <label>Phone</label>
          <input v-model="settingsForm.phone" type="tel" required />
          <label>Brand colour (optional)</label>
          <div class="brand-row">
            <input v-model="settingsForm.brandPrimary" type="text" placeholder="#062B4F" maxlength="20" />
            <input
              class="brand-swatch"
              type="color"
              :value="settingsForm.brandPrimary?.match(/^#([0-9a-fA-F]{6})$/) ? settingsForm.brandPrimary : '#062b4f'"
              @input="settingsForm.brandPrimary = $event.target.value"
            />
          </div>
          <p class="muted tiny">Email, referral code, and wholesale rate are managed by GoLyt.</p>
          <div class="auth-actions-row">
            <button class="auth-submit" type="submit" :disabled="settingsBusy">
              {{ settingsBusy ? 'Saving…' : 'Save changes' }}
            </button>
            <button class="ghost" type="button" :disabled="settingsBusy" @click="cancelEditSettings">
              Cancel
            </button>
          </div>
        </form>

        <dl v-else class="settings-grid">
          <div class="settings-row">
            <div>
              <dt class="muted tiny">Display name</dt>
              <dd>{{ partner?.displayName || partner?.legalName || '—' }}</dd>
            </div>
            <button type="button" class="icon-edit" title="Edit display name" aria-label="Edit display name" @click="startEditSettings">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M4 17.25V20h2.75L17.8 8.95l-2.75-2.75L4 17.25zM20.7 7.04a.996.996 0 000-1.41l-2.34-2.34a.996.996 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
          <div>
            <dt class="muted tiny">Contact person</dt>
            <dd>{{ partner?.contactPerson || '—' }}</dd>
          </div>
          <div>
            <dt class="muted tiny">Phone</dt>
            <dd>{{ partner?.phone || '—' }}</dd>
          </div>
          <div>
            <dt class="muted tiny">Email</dt>
            <dd>{{ partner?.email || '—' }}</dd>
          </div>
          <div>
            <dt class="muted tiny">Referral code</dt>
            <dd><code>{{ partner?.referralCode || '—' }}</code></dd>
          </div>
          <div>
            <dt class="muted tiny">Wholesale rate</dt>
            <dd>{{ money(partner?.wholesaleRateMinor, partner?.currency || 'USD') }} per bag</dd>
          </div>
          <div v-if="partner?.brandPrimary">
            <dt class="muted tiny">Brand colour</dt>
            <dd class="brand-value">
              <span class="brand-dot" :style="{ background: partner.brandPrimary }" />
              {{ partner.brandPrimary }}
            </dd>
          </div>
        </dl>
      </div>

      <form v-else-if="panel === 'create'" class="travel-form cardish" novalidate @submit.prevent="submitBooking">
        <h3>Book for a traveller (JRO → ZNZ hotel delivery)</h3>
        <label>Traveller full name</label>
        <input v-model="bookingForm.travellerFullName" required />
        <label>Traveller email</label>
        <input v-model="bookingForm.travellerEmail" type="email" required />
        <label>Traveller phone</label>
        <input v-model="bookingForm.travellerPhone" type="tel" required />
        <label>Nationality</label>
        <select v-model="bookingForm.travellerNationality" required>
          <option v-for="opt in NATIONALITY_OPTIONS" :key="opt.code" :value="opt.code">{{ opt.label }}</option>
        </select>
        <label>Passport number</label>
        <input v-model="bookingForm.travellerPassportNumber" required />

        <label>Bags</label>
        <input v-model.number="bookingForm.bagCount" type="number" min="1" required />
        <label>Estimated weight per bag (kg)</label>
        <input
          v-model.number="bookingForm.estimatedWeightKgPerBag"
          type="number"
          min="0"
          step="0.1"
          placeholder="e.g. 23"
        />

        <aside v-if="wholesalePreview" class="wholesale-preview">
          <p>
            <strong>{{ wholesalePreview.bags }}</strong> × {{ wholesalePreview.perBag }}
            = <strong>{{ wholesalePreview.wholesaleTotal }}</strong>
            <span class="muted"> wholesale</span>
          </p>
          <p v-if="wholesalePreview.guestFacing" class="muted">
            Guest-facing display: <strong>{{ wholesalePreview.guestFacing }}</strong>
          </p>
        </aside>

        <label>Package mode</label>
        <select v-model="bookingForm.packageMode">
          <option value="INCLUDED">Included in package</option>
          <option value="OPTIONAL_UPGRADE">Optional upgrade</option>
        </select>
        <label>Guest-facing amount (minor units, optional)</label>
        <input
          v-model.number="bookingForm.guestFacingAmountMinor"
          type="number"
          min="0"
          step="1"
          placeholder="e.g. 15130 for $151.30"
        />

        <label>International arrival flight</label>
        <input v-model="bookingForm.internationalArrivalFlight" required />
        <label>JRO arrival date</label>
        <DateField v-model="bookingForm.kiaArrivalDate" required />
        <label>Zanzibar travel date</label>
        <DateField v-model="bookingForm.zanzibarTravelDate" required />
        <label>Zanzibar departure date</label>
        <DateField v-model="bookingForm.zanzibarDepartureDate" required />
        <label>Zanzibar hotel (JRO → ZNZ)</label>
        <input v-model="bookingForm.zanzibarHotel" required />
        <label>Notes</label>
        <textarea v-model="bookingForm.notes" rows="2" />

        <label class="check-row">
          <input v-model="bookingForm.termsAccepted" type="checkbox" />
          Terms accepted
        </label>
        <label class="check-row">
          <input v-model="bookingForm.personalEffectsDeclared" type="checkbox" />
          Personal effects only
        </label>

        <button type="submit" :disabled="busy">Create &amp; pay Business Partner rate</button>
      </form>
      </template>
    </div>
  </section>
</template>

<style scoped>
.partner-page {
  max-width: 720px;
}
.partner-hero {
  margin-bottom: 0.5rem;
}
.partner-kicker {
  margin: 0 0 0.4rem;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--sky-deep, #008fc9);
}
.partner-auth {
  margin-top: 1rem;
}
.partner-demo {
  margin: 0.35rem 0 0;
  text-align: center;
}
.cardish {
  margin-top: 1.25rem;
  padding: 1.35rem 1.25rem;
  border-radius: var(--radius-lg, 18px);
  background: var(--card-bg, #fff);
  border: var(--card-border, 1px solid rgba(0, 165, 232, 0.14));
  box-shadow: var(--shadow-card, 0 14px 32px rgba(6, 43, 79, 0.06));
}
.partner-summary {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  margin: 1rem 0 1.25rem;
}
.partner-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.licence-onboarding {
  margin-top: 1rem;
}
.licence-onboarding .field {
  display: grid;
  gap: 0.4rem;
  margin: 1rem 0;
}
.licence-reject,
.licence-pending {
  margin: 0.85rem 0;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: 1px solid rgba(0, 165, 232, 0.18);
  background: rgba(223, 243, 251, 0.55);
}
.licence-reject {
  border-color: rgba(180, 35, 24, 0.28);
  background: rgba(180, 35, 24, 0.06);
}
.licence-reject p,
.licence-pending p {
  margin: 0.35rem 0 0;
}
.partner-booking-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.75rem;
}
.partner-booking-list li {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 0.35rem 0.75rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid rgba(212, 228, 239, 0.95);
}
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 0.85rem;
  margin-top: 0.75rem;
}
.kpi {
  display: grid;
  gap: 0.25rem;
  padding: 0.85rem;
  border: 1px solid rgba(0, 165, 232, 0.16);
  border-radius: 12px;
  background: linear-gradient(180deg, #fff, rgba(223, 243, 251, 0.45));
}
.kpi strong {
  font-size: 1.35rem;
  color: var(--navy, #062b4f);
}
.settings-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.settings-head h3 {
  margin: 0;
}
.settings-grid {
  display: grid;
  gap: 0.85rem;
  margin: 0.75rem 0 0;
}
.settings-grid dd {
  margin: 0.15rem 0 0;
  font-weight: 600;
  color: var(--navy, #062b4f);
}
.settings-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}
.icon-edit {
  flex: 0 0 auto;
  width: 2.25rem;
  height: 2.25rem;
  display: grid;
  place-items: center;
  border: 1px solid rgba(0, 165, 232, 0.28) !important;
  border-radius: 10px !important;
  background: rgba(0, 165, 232, 0.1) !important;
  color: var(--sky-deep, #008fc9) !important;
  box-shadow: none !important;
  padding: 0 !important;
  cursor: pointer;
}
.icon-edit svg {
  width: 1.1rem;
  height: 1.1rem;
}
.icon-edit:hover {
  background: rgba(0, 165, 232, 0.18) !important;
  border-color: rgba(0, 165, 232, 0.5) !important;
  transform: none !important;
  filter: none !important;
}
.settings-edit {
  display: grid;
  gap: 0.35rem;
  margin-top: 1rem;
}
.settings-edit label {
  margin-top: 0.45rem;
}
.brand-row {
  display: flex;
  gap: 0.65rem;
  align-items: center;
}
.brand-swatch {
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 1px solid var(--line, #d4e4ef);
  border-radius: 10px;
  background: transparent;
  cursor: pointer;
}
.brand-value {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.brand-dot {
  width: 0.9rem;
  height: 0.9rem;
  border-radius: 50%;
  border: 1px solid rgba(6, 43, 79, 0.15);
}
.form-error {
  color: #b42318;
}
.tiny {
  font-size: 0.85rem;
}
.wholesale-preview {
  margin: 0.75rem 0 1rem;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: 1px solid rgba(0, 165, 232, 0.28);
  background: rgba(0, 165, 232, 0.08);
}
.wholesale-preview p {
  margin: 0.2rem 0;
}
</style>
