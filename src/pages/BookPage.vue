<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { api, authHeaders } from '../api'
import {
  clearBookingDraft,
  loadBookingDraft,
  markReturnToBooking,
  saveBookingDraft
} from '../bookingDraft'
import { airlineCodeFromFlight, airlineNameFromCode } from '../airlines'
import DateField from '../components/DateField.vue'
import { formatDateTime } from '../format'
import { useSession } from '../composables/useSession'

const props = defineProps({
  t: { type: Object, required: true },
  services: { type: Array, default: () => [] },
  servicesLoading: { type: Boolean, default: false },
  servicesError: { type: String, default: '' },
  signedIn: { type: Boolean, default: false }
})

const emit = defineEmits(['navigate', 'retry-services'])
const { createBooking: saveBooking, profile } = useSession()

const customerName = computed(() => profile.value?.fullName?.trim() || '')

function readHashQuery() {
  const raw = (window.location.hash || '').replace(/^#\/?/, '')
  const query = raw.includes('?') ? raw.slice(raw.indexOf('?') + 1) : ''
  return new URLSearchParams(query)
}

function normalizeChannel(value) {
  const next = String(value || '').trim().toUpperCase()
  if (next === 'PARTNER' || next === 'WALK_IN' || next === 'INDIVIDUAL') return next
  return 'INDIVIDUAL'
}

const emptyForm = () => ({
  internationalArrivalFlight: '',
  kiaArrivalDate: '',
  zanzibarTravelDate: '',
  zanzibarDepartureDate: '',
  zanzibarFlight: '',
  tourOperator: '',
  bookingReference: '',
  zanzibarHotel: '',
  notes: ''
})

const restored = loadBookingDraft()
const hashQuery = readHashQuery()
const channel = ref(normalizeChannel(hashQuery.get('channel') || restored?.channel || 'INDIVIDUAL'))
const acquisitionSource = ref((hashQuery.get('utm_source') || 'direct').trim() || 'direct')
const referralCode = ref((hashQuery.get('ref') || '').trim())
const termsAccepted = ref(false)
const personalEffectsDeclared = ref(false)
const step = ref(restored?.step || 'service')
const selectedService = ref(restored?.selectedService ?? null)
const bagCount = ref(restored?.bagCount || 1)
const provider = ref(restored?.provider || 'CARD')
const quote = ref(restored?.quote || null)
const booking = ref(null)
const payment = ref(null)
const error = ref('')
const busy = ref(false)
const bookingForm = ref({ ...emptyForm(), ...(restored?.bookingForm || {}) })
const resumeNotice = ref('')

const intlFlights = ref([])
const znzFlights = ref([])
const hotels = ref([])
const ADD = '__add__'
let skipNextServiceAutoSelect = Boolean(restored?.selectedService)

function selectChannel(next) {
  channel.value = normalizeChannel(next)
  const params = new URLSearchParams()
  params.set('channel', channel.value)
  if (acquisitionSource.value && acquisitionSource.value !== 'direct') {
    params.set('utm_source', acquisitionSource.value)
  }
  if (referralCode.value) params.set('ref', referralCode.value)
  window.location.hash = `/book?${params.toString()}`
}

const stepOrder = ['service', 'quote', 'travel', 'confirm', 'done']

const stepMeta = computed(() => [
  { key: 'service', label: props.t.book.steps.service },
  { key: 'quote', label: props.t.book.steps.quote },
  { key: 'travel', label: props.t.book.steps.travel },
  { key: 'confirm', label: props.t.book.steps.confirm },
  { key: 'done', label: props.t.book.steps.done }
])

const selectedServiceRow = computed(() =>
  props.services.find((row) => row.id === selectedService.value) || null
)

const quoteTotal = computed(() => {
  if (!quote.value?.totalAmountMinor) return ''
  return `${quote.value.currency} ${(quote.value.totalAmountMinor / 100).toLocaleString()}`
})

function stepIndex(key) {
  return stepOrder.indexOf(key)
}

function isStepDone(key) {
  return stepIndex(key) < stepIndex(step.value)
}

function isStepCurrent(key) {
  return step.value === key
}

function formatMoney(service) {
  if (!service?.amountMinor) return ''
  return `${service.currency} ${(service.amountMinor / 100).toLocaleString()}`
}

function flightLabel(row) {
  if (!row) return ''
  const code = row.code || ''
  const airlineCode = (row.airlineCode || airlineCodeFromFlight(code) || '').toUpperCase()
  const airline = airlineNameFromCode(airlineCode)
  const head = airline && code ? `${airline} ${code}` : airline || code || row.label || row.name || ''
  if (head && row.routeNote) return `${head} — ${row.routeNote}`
  return head
}

function selectService(id) {
  selectedService.value = id
  error.value = ''
}

function bumpBags(delta) {
  bagCount.value = Math.max(1, Number(bagCount.value || 1) + delta)
}

function hotelLabel(row) {
  if (!row) return ''
  return row.label || (row.area ? `${row.name} — ${row.area}` : row.name) || ''
}

async function loadFlights() {
  try {
    const [intl, znz, hotelRows] = await Promise.all([
      api('/api/v1/public/flights?corridor=INTERNATIONAL_ARRIVAL'),
      api('/api/v1/public/flights?corridor=ZNZ'),
      api('/api/v1/public/hotels')
    ])
    intlFlights.value = Array.isArray(intl) ? intl : []
    znzFlights.value = Array.isArray(znz) ? znz : []
    hotels.value = Array.isArray(hotelRows) ? hotelRows : []
  } catch {
    intlFlights.value = []
    znzFlights.value = []
    hotels.value = []
  }
}

async function onFlightSelect(field, corridor, value) {
  if (value !== ADD) {
    bookingForm.value[field] = value
    return
  }
  const promptLabel = corridor === 'ZNZ' ? props.t.book.addZnzFlight : props.t.book.addIntlFlight
  const entered = window.prompt(promptLabel, '')
  if (!entered || !entered.trim()) {
    bookingForm.value[field] = ''
    return
  }
  try {
    const created = await api('/api/v1/flights', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ corridor, code: entered.trim() })
    })
    const list = corridor === 'ZNZ' ? znzFlights : intlFlights
    if (!list.value.some((row) => row.code === created.code)) {
      list.value = [...list.value, created].sort(
        (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.code.localeCompare(b.code)
      )
    }
    bookingForm.value[field] = created.code
  } catch (err) {
    error.value = err.message
    bookingForm.value[field] = ''
  }
}

async function onHotelSelect(value) {
  if (value !== ADD) {
    bookingForm.value.zanzibarHotel = value
    return
  }
  const entered = window.prompt(props.t.book.addHotelPrompt, '')
  if (!entered || !entered.trim()) {
    bookingForm.value.zanzibarHotel = ''
    return
  }
  try {
    const created = await api('/api/v1/hotels', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ name: entered.trim() })
    })
    if (!hotels.value.some((row) => row.name === created.name)) {
      hotels.value = [...hotels.value, created].sort(
        (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.name.localeCompare(b.name)
      )
    }
    bookingForm.value.zanzibarHotel = created.name
  } catch (err) {
    error.value = err.message
    bookingForm.value.zanzibarHotel = ''
  }
}

function persistDraft() {
  saveBookingDraft({
    step: step.value,
    selectedService: selectedService.value,
    bagCount: bagCount.value,
    provider: provider.value,
    quote: quote.value,
    bookingForm: { ...bookingForm.value }
  })
}

watch(
  [step, selectedService, bagCount, provider, quote, bookingForm],
  () => {
    persistDraft()
  },
  { deep: true }
)

async function refreshQuoteForSignedInUser() {
  const serviceId = selectedService.value
  const bags = Math.max(1, Number(bagCount.value) || 1)
  if (!serviceId || !props.signedIn) return false
  busy.value = true
  try {
    quote.value = await api('/api/v1/customer/quotations', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ serviceId, bagCount: bags })
    })
    step.value = 'travel'
    resumeNotice.value = props.t.book.resumeReady
    persistDraft()
    return true
  } catch (err) {
    error.value = err.message || props.t.common.error
    return false
  } finally {
    busy.value = false
  }
}

onMounted(async () => {
function syncAcquisitionFromHash() {
  const query = readHashQuery()
  if (query.has('channel')) channel.value = normalizeChannel(query.get('channel'))
  if (query.has('utm_source')) {
    acquisitionSource.value = (query.get('utm_source') || 'direct').trim() || 'direct'
  }
  if (query.has('ref')) referralCode.value = (query.get('ref') || '').trim()
}

onMounted(async () => {
  syncAcquisitionFromHash()
  window.addEventListener('hashchange', syncAcquisitionFromHash)
  await loadFlights()
  if (props.signedIn && quote.value && step.value === 'travel') {
    // Guest quote may not be usable after login — re-issue as customer quote.
    await refreshQuoteForSignedInUser()
  } else if (props.signedIn && quote.value && (step.value === 'quote' || step.value === 'travel')) {
    await refreshQuoteForSignedInUser()
  }
})

onUnmounted(() => {
  window.removeEventListener('hashchange', syncAcquisitionFromHash)

watch(
  () => props.signedIn,
  async (ok, was) => {
    if (ok) await loadFlights()
    // Only when transitioning guest → signed-in (not on initial mount).
    if (ok && was === false && quote.value) {
      await refreshQuoteForSignedInUser()
    }
  }
)

watch(
  () => props.services,
  (list) => {
    if (!list?.length) return
    const stillValid = list.some((row) => row.id === selectedService.value)
    if (skipNextServiceAutoSelect) {
      skipNextServiceAutoSelect = false
      if (stillValid) return
    }
    if (!selectedService.value || !stillValid) {
      selectedService.value = list[0].id
    }
  },
  { immediate: true }
)

function goSignIn() {
  persistDraft()
  markReturnToBooking()
  emit('navigate', 'account')
}

async function createQuote() {
  error.value = ''
  quote.value = null
  booking.value = null
  payment.value = null

  const serviceId = selectedService.value ?? props.services[0]?.id ?? null
  if (!serviceId) {
    error.value = props.t.common.chooseService
    return
  }
  selectedService.value = serviceId

  const bags = Math.max(1, Number(bagCount.value) || 1)
  bagCount.value = bags

  busy.value = true
  try {
    const path = props.signedIn ? '/api/v1/customer/quotations' : '/api/v1/quotations'
    quote.value = await api(path, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ serviceId, bagCount: bags })
    })
    step.value = 'quote'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } catch (err) {
    error.value = err.message || props.t.common.error
  } finally {
    busy.value = false
  }
}

function goTravel() {
  error.value = ''
  if (!quote.value?.id) {
    error.value = props.t.common.chooseService
    return
  }
  step.value = 'travel'
  persistDraft()
}

function parseIsoDate(value) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const [y, m, d] = value.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function validateStayDates() {
  const kia = parseIsoDate(bookingForm.value.kiaArrivalDate)
  const travel = parseIsoDate(bookingForm.value.zanzibarTravelDate)
  const departure = parseIsoDate(bookingForm.value.zanzibarDepartureDate)
  if (!kia || !travel || !departure) {
    return props.t.book.stayDatesRequired
  }
  if (travel < kia) {
    return props.t.book.znzBeforeKia
  }
  const minDeparture = new Date(travel)
  minDeparture.setDate(minDeparture.getDate() + 2)
  if (departure < minDeparture) {
    return props.t.book.departureTooSoon
  }
  return ''
}

async function createBooking() {
  error.value = ''
  payment.value = null
  if (!quote.value?.id) {
    error.value = props.t.common.chooseService
    return
  }
  if (!props.signedIn) {
    step.value = 'travel'
    return
  }
  const stayError = validateStayDates()
  if (stayError) {
    error.value = stayError
    return
  }
  if (!bookingForm.value.zanzibarHotel?.trim()) {
    error.value = props.t.book.hotelRequired
    return
  }
  busy.value = true
  if (!termsAccepted.value) {
    error.value = props.t.book.termsRequired
    return
  }
  if (!personalEffectsDeclared.value) {
    error.value = props.t.book.personalEffectsRequired
    return
  }
  busy.value = true
  try {
    booking.value = await saveBooking({
      quotationId: quote.value.id,
      ...bookingForm.value,
      channel: channel.value,
      acquisitionSource: acquisitionSource.value || 'direct',
      referralCode: referralCode.value || null,
      termsAccepted: true,
      personalEffectsDeclared: true
    step.value = 'confirm'
    clearBookingDraft()
  } catch (err) {
    error.value = err.message || props.t.common.error
  } finally {
    busy.value = false
  }
}

async function initiatePayment() {
  error.value = ''
  if (!booking.value?.id || !quote.value?.id) {
    error.value = props.t.common.error
    return
  }
  busy.value = true
  try {
    payment.value = await api('/api/v1/payments/initiate', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        provider: provider.value,
        bookingId: booking.value.id,
        quotationId: quote.value.id,
        idempotencyKey: `web-${booking.value.id}-${quote.value.id}-${provider.value}`
      })
    })
    if (payment.value.checkoutUrl) {
      const completed = await api(`${payment.value.checkoutUrl.replace(/^https?:\/\/[^/]+/, '')}`, {
      const checkoutUrl = String(payment.value.checkoutUrl)
      const sandbox =
        payment.value.sandbox === true ||
        checkoutUrl.includes('/sandbox/')
      if (!sandbox) {
        // Live CRDB Lipa Hapa / CyberSource hosted checkout
        window.location.href = checkoutUrl
        return
      }
      const completed = await api(`${checkoutUrl.replace(/^https?:\/\/[^/]+/, '')}`, {
        headers: authHeaders()
      }).catch(async () =>
        api(`/api/v1/payments/sandbox/complete?paymentId=${payment.value.id}&ref=${encodeURIComponent(payment.value.externalRef || '')}`)
      )
      payment.value = completed.payment || completed
    }
    if (booking.value) {
      booking.value = { ...booking.value, status: 'OPEN' }
    }
    step.value = 'done'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } catch (err) {
    error.value = err.message
  } finally {
    busy.value = false
  }
}

function goBack() {
  error.value = ''
  if (step.value === 'quote') step.value = 'service'
  else if (step.value === 'travel') step.value = 'quote'
  else if (step.value === 'confirm') step.value = 'travel'
}

function resetToService() {
  error.value = ''
  resumeNotice.value = ''
  quote.value = null
  booking.value = null
  payment.value = null
  bookingForm.value = emptyForm()
  step.value = 'service'
  clearBookingDraft()
}
</script>

<template>
  <section class="section book-page page-enter">
    <header class="book-hero">
      <p class="book-kicker">{{ t.book.welcome }}</p>
      <h2>{{ t.book.title }}</h2>
      <p class="lead">{{ t.book.lead }}</p>
      <p class="muted book-welcome-body">{{ t.book.welcomeBody }}</p>
    </header>
      <div class="book-channels">
        <p class="book-channel-title">{{ t.book.channelTitle }}</p>
        <p class="muted">{{ t.book.channelHint }}</p>
        <div class="book-channel-actions" role="group" :aria-label="t.book.channelTitle">
          <button
            type="button"
            class="book-channel"
            :class="{ active: channel === 'INDIVIDUAL' }"
            @click="selectChannel('INDIVIDUAL')"
          >
            {{ t.book.channelIndividual }}
          </button>
          <button
            type="button"
            class="book-channel"
            :class="{ active: channel === 'PARTNER' }"
            @click="selectChannel('PARTNER')"
          >
            {{ t.book.channelPartner }}
          </button>
          <button
            type="button"
            class="book-channel"
            :class="{ active: channel === 'WALK_IN' }"
            @click="selectChannel('WALK_IN')"
          >
            {{ t.book.channelWalkIn }}
          </button>
        </div>
      </div>

    <ol class="book-steps" aria-label="Booking progress">
      <li
        v-for="item in stepMeta"
        :key="item.key"
        :class="{ on: isStepCurrent(item.key), done: isStepDone(item.key) }"
      >
        <span class="book-step-index">{{ stepIndex(item.key) + 1 }}</span>
        <span class="book-step-label">{{ item.label }}</span>
      </li>
    </ol>

    <p v-if="resumeNotice" class="ok book-error">{{ resumeNotice }}</p>
    <p v-if="error" class="err book-error">{{ error }}</p>

    <!-- Step 1: Service -->
    <div v-if="step === 'service'" class="book-panel">
      <h3>{{ t.book.stepServiceTitle }}</h3>
      <p class="muted">{{ t.book.stepServiceLead }}</p>

      <p v-if="servicesLoading" class="muted">{{ t.services.loading }}</p>
      <div v-else-if="servicesError" class="account-gate">
        <p class="err">{{ servicesError }}</p>
        <button type="button" class="auth-submit" @click="emit('retry-services')">
          {{ t.book.retryServices }}
        </button>
      </div>
      <p v-else-if="!services.length" class="muted">{{ t.book.emptyServices }}</p>

      <template v-else>
        <div class="service-picker">
          <button
            v-for="service in services"
            :key="service.id"
            type="button"
            class="service-pick"
            :class="{ on: selectedService === service.id }"
            @click="selectService(service.id)"
          >
            <span class="service-pick-copy">
              <strong>{{ service.name }}</strong>
              <span class="muted">{{ service.description || service.code }}</span>
            </span>
            <span v-if="service.amountMinor" class="service-pick-price">
              {{ formatMoney(service) }}
              <small>{{ t.book.perBag }}</small>
            </span>
          </button>
        </div>

        <div class="bag-row">
          <div>
            <label>{{ t.book.bags }}</label>
            <p class="muted bag-hint">{{ t.book.bagHint }}</p>
          </div>
          <div class="bag-stepper" role="group" :aria-label="t.book.bags">
            <button type="button" @click="bumpBags(-1)" :disabled="bagCount <= 1">−</button>
            <input v-model.number="bagCount" type="number" min="1" />
            <button type="button" @click="bumpBags(1)">+</button>
          </div>
        </div>

        <div class="book-actions">
          <button
            type="button"
            class="auth-submit"
            :disabled="busy"
            @click="createQuote"
          >
            {{ busy ? t.book.quoting : t.book.continueQuote }}
          </button>
        </div>
      </template>
    </div>

    <!-- Step 2: Quote -->
    <div v-else-if="step === 'quote'" class="book-panel">
      <h3>{{ t.book.stepQuoteTitle }}</h3>
      <p class="muted">{{ t.book.stepQuoteLead }}</p>

      <div v-if="quote" class="quote-card">
        <p class="quote-eyebrow">{{ t.book.quoteReady }}</p>
        <p class="quote-total">{{ quoteTotal }}</p>
        <dl class="quote-meta">
          <div>
            <dt>{{ t.book.service }}</dt>
            <dd>{{ quote.serviceName || selectedServiceRow?.name }}</dd>
          </div>
          <div>
            <dt>{{ t.book.bags }}</dt>
            <dd>{{ quote.bagCount }}</dd>
          </div>
          <div>
            <dt>{{ t.book.expires }}</dt>
            <dd>{{ formatDateTime(quote.expiresAt) }}</dd>
          </div>
        </dl>
      </div>

      <div class="book-actions split-actions">
        <button type="button" class="auth-submit secondary" @click="resetToService">{{ t.book.changeSelection }}</button>
        <button type="button" class="auth-submit" @click="goTravel">{{ t.book.continueTravel }}</button>
      </div>
    </div>

    <!-- Step 3: Travel -->
    <div v-else-if="step === 'travel'" class="book-panel">
      <h3 class="book-travel-heading">
        {{ t.book.stepTravelTitle }}
        <span v-if="customerName" class="book-customer-name">{{ customerName }}</span>
      </h3>
      <p class="muted">{{ t.book.stepTravelLead }}</p>

      <aside v-if="quote" class="quote-chip">
        <strong>{{ quoteTotal }}</strong>
        <span>{{ quote.serviceName }} · {{ quote.bagCount }} {{ t.book.bags.toLowerCase() }}</span>
      </aside>

      <div v-if="!signedIn" class="account-gate">
        <h4>{{ t.book.needAccountTitle }}</h4>
        <p class="muted">{{ t.book.needAccount }}</p>
        <p class="muted">{{ t.book.quoteKept }}</p>
        <button type="button" class="auth-submit" @click="goSignIn">{{ t.book.signInCta }}</button>
      </div>

      <form v-else class="travel-form" @submit.prevent="createBooking">
        <fieldset class="travel-group">
          <legend>{{ t.book.arrivalGroup }}</legend>
          <label>{{ t.book.flight }}</label>
          <select
            :value="bookingForm.internationalArrivalFlight"
            required
            @change="onFlightSelect('internationalArrivalFlight', 'INTERNATIONAL_ARRIVAL', $event.target.value)"
          >
            <option value="">{{ t.common.select }}</option>
            <option v-for="row in intlFlights" :key="row.id" :value="row.code">{{ flightLabel(row) }}</option>
            <option :value="ADD">{{ t.book.addFlightOption }}</option>
          </select>
          <label>{{ t.book.kiaDate }}</label>
          <DateField v-model="bookingForm.kiaArrivalDate" required />
        </fieldset>

        <fieldset class="travel-group">
          <legend>{{ t.book.znzGroup }}</legend>
          <label>{{ t.book.znzDate }}</label>
          <DateField v-model="bookingForm.zanzibarTravelDate" required />
          <label>{{ t.book.znzDeparture }}</label>
          <DateField v-model="bookingForm.zanzibarDepartureDate" required />
          <p class="muted book-bag-window-hint">{{ t.book.bagTravelHint }}</p>
          <label>{{ t.book.znzFlight }}</label>
          <select
            :value="bookingForm.zanzibarFlight"
            @change="onFlightSelect('zanzibarFlight', 'ZNZ', $event.target.value)"
          >
            <option value="">{{ t.common.select }}</option>
            <option v-for="row in znzFlights" :key="row.id" :value="row.code">{{ flightLabel(row) }}</option>
            <option :value="ADD">{{ t.book.addFlightOption }}</option>
          </select>
          <label>{{ t.book.hotel }}</label>
          <select
            :value="bookingForm.zanzibarHotel"
            required
            @change="onHotelSelect($event.target.value)"
          >
            <option value="">{{ t.common.select }}</option>
            <option
              v-if="bookingForm.zanzibarHotel && !hotels.some((row) => row.name === bookingForm.zanzibarHotel)"
              :value="bookingForm.zanzibarHotel"
            >
              {{ bookingForm.zanzibarHotel }}
            </option>
            <option v-for="row in hotels" :key="row.id" :value="row.name">{{ hotelLabel(row) }}</option>
            <option :value="ADD">{{ t.book.addHotelOption }}</option>
          </select>
        </fieldset>

        <fieldset class="travel-group">
          <legend>{{ t.book.extrasGroup }}</legend>
          <label>{{ t.book.operator }}</label>
          <input v-model="bookingForm.tourOperator" />
          <label>{{ t.book.reference }}</label>
          <input v-model="bookingForm.bookingReference" />
          <label>{{ t.book.notes }}</label>
          <textarea v-model="bookingForm.notes" rows="3" />
        </fieldset>

        <div class="book-actions split-actions">
        <fieldset class="travel-group">
          <legend>{{ t.book.channelTitle }}</legend>
          <label class="check-row">
            <input v-model="termsAccepted" type="checkbox" required />
            <span>{{ t.book.termsAccept }}</span>
          </label>
          <label class="check-row">
            <input v-model="personalEffectsDeclared" type="checkbox" required />
            <span>{{ t.book.personalEffects }}</span>
          </label>
        </fieldset>

          <button type="button" class="auth-submit secondary" @click="goBack">{{ t.book.back }}</button>
          <button type="submit" class="auth-submit" :disabled="busy">
            {{ busy ? t.book.creating : t.book.create }}
          </button>
        </div>
      </form>

      <div v-if="!signedIn" class="book-actions">
        <button type="button" class="auth-submit secondary" @click="goBack">{{ t.book.back }}</button>
      </div>
    </div>

    <!-- Step 4: Confirm -->
    <div v-else-if="step === 'confirm'" class="book-panel">
      <h3>{{ t.book.stepConfirmTitle }}</h3>
      <p class="muted">{{ t.book.stepConfirmLead }}</p>

      <div v-if="booking" class="confirm-card">
        <p class="quote-eyebrow">{{ t.book.bookingReady }}</p>
        <h4>{{ booking.bookingNumber }}</h4>
        <p class="status-line">{{ booking.status }}</p>
        <p class="muted">{{ t.book.bookingReadyBody }}</p>
        <p v-if="booking.zanzibarHotel" class="muted">{{ t.book.hotel }}: {{ booking.zanzibarHotel }}</p>
        <p v-if="quote" class="quote-total compact">{{ quoteTotal }}</p>
      </div>

      <div class="pay-block">
        <label>{{ t.book.payProvider }}</label>
        <div class="pay-options">
          <button
            type="button"
            class="pay-option"
            :class="{ on: provider === 'CARD' }"
            @click="provider = 'CARD'"
          >
            {{ t.book.card }}
          </button>
          <button
            type="button"
            class="pay-option"
            :class="{ on: provider === 'MOBILE_MONEY' }"
            @click="provider = 'MOBILE_MONEY'"
          >
            {{ t.book.mobileMoney }}
          </button>
        </div>
        <p class="muted">{{ t.book.payNote }}</p>
        <p v-if="payment" class="ok">{{ payment.status }} · {{ payment.receiptNumber || payment.externalRef }}</p>
      </div>

      <div class="book-actions split-actions">
        <button type="button" class="auth-submit secondary" @click="goBack">{{ t.book.back }}</button>
        <button type="button" class="auth-submit" :disabled="busy" @click="initiatePayment">
          {{ busy ? t.book.paying : t.book.payStub }}
        </button>
      </div>
    </div>

    <!-- Step 5: Paid — corridor next steps -->
    <div v-else class="book-panel">
      <h3>{{ t.book.stepDoneTitle }}</h3>
      <p class="muted">{{ t.book.stepDoneLead }}</p>

      <div v-if="booking" class="confirm-card">
        <p class="quote-eyebrow">{{ t.book.paidReady }}</p>
        <h4>{{ booking.bookingNumber }}</h4>
        <p class="status-line ok">{{ booking.status }}</p>
        <p v-if="payment" class="ok">
          {{ payment.status }} · {{ payment.receiptNumber || payment.externalRef }}
        </p>
      </div>

      <ol class="book-next-steps">
        <li>{{ t.book.nextKia }}</li>
        <li>{{ t.book.nextTrack }}</li>
        <li>{{ t.book.nextHotel }}</li>
      </ol>

      <div class="book-actions split-actions">
        <button type="button" class="auth-submit secondary" @click="emit('navigate', 'account')">
          {{ t.book.viewAccount }}
        </button>
        <button type="button" class="auth-submit" @click="emit('navigate', 'track')">
          {{ t.book.goTrack }}
        </button>
      </div>
      <div class="book-actions">
        <button type="button" class="auth-submit secondary" @click="resetToService">
          {{ t.book.bookAnother }}
        </button>
        <button type="button" class="auth-submit secondary" @click="emit('navigate', 'guide')">
          {{ t.nav.guide }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.book-next-steps {
  margin: 1.25rem 0 0;
  padding-left: 1.25rem;
  display: grid;
  gap: 0.65rem;
  color: inherit;
}
</style>
