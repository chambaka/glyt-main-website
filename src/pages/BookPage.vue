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
import { notify } from '../dialog'

const props = defineProps({
  t: { type: Object, required: true },
  pricing: { type: Object, default: null },
  pricingLoading: { type: Boolean, default: false },
  pricingError: { type: String, default: '' },
  signedIn: { type: Boolean, default: false }
})

const emit = defineEmits(['navigate', 'retry-pricing'])
const { createBooking: saveBooking, profile } = useSession()

const customerName = computed(() => profile.value?.fullName?.trim() || '')

function readHashQuery() {
  const raw = (window.location.hash || '').replace(/^#\/?/, '')
  const query = raw.includes('?') ? raw.slice(raw.indexOf('?') + 1) : ''
  return new URLSearchParams(query)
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
/** Public website: INDIVIDUAL retail, or WALK_IN via ?channel=walk-in. PARTNER = #/partner. */
function channelFromQuery(query) {
  const raw = (query.get('channel') || '').trim().toLowerCase()
  if (raw === 'walk-in' || raw === 'walk_in' || raw === 'walkin') return 'WALK_IN'
  return 'INDIVIDUAL'
}
const channel = channelFromQuery(hashQuery)
const acquisitionSource = ref((hashQuery.get('utm_source') || 'direct').trim() || 'direct')
const referralCode = ref((hashQuery.get('ref') || '').trim())
const termsAccepted = ref(false)
const personalEffectsDeclared = ref(false)
function initialStep() {
  const raw = restored?.step === 'service' ? 'bags' : (restored?.step || 'bags')
  // Legacy drafts had quote before travel; new flow is Journey → Guest → Baggage → Payment.
  if (raw === 'quote' && !restored?.bookingForm?.zanzibarHotel) return 'travel'
  return raw
}
const step = ref(initialStep())
const bagCount = ref(restored?.bagCount || 1)
const estimatedWeightKgPerBag = ref(
  restored?.estimatedWeightKgPerBag != null ? Number(restored.estimatedWeightKgPerBag) : null
)
const provider = ref(restored?.provider || 'CARD')
const quote = ref(restored?.quote || null)
const booking = ref(null)
const payment = ref(null)
const busy = ref(false)
const bookingForm = ref({ ...emptyForm(), ...(restored?.bookingForm || {}) })

const intlFlights = ref([])
const znzFlights = ref([])
const hotels = ref([])
const tourOperators = ref([])
const ADD = '__add__'

const stepOrder = ['bags', 'travel', 'quote', 'confirm', 'done']

const stepMeta = computed(() => [
  { key: 'bags', label: props.t.book.steps.bags },
  { key: 'travel', label: props.t.book.steps.travel },
  { key: 'quote', label: props.t.book.steps.quote },
  { key: 'confirm', label: props.t.book.steps.confirm },
  { key: 'done', label: props.t.book.steps.done }
])

function moneyLabel(minor, currency) {
  if (minor == null) return ''
  return `${currency || 'USD'} ${(Number(minor) / 100).toLocaleString()}`
}

function quotePayload(row) {
  if (!row) return null
  if (row.payload && typeof row.payload === 'object') return row.payload
  if (typeof row.payloadJson === 'string' && row.payloadJson.trim()) {
    try {
      return JSON.parse(row.payloadJson)
    } catch {
      return null
    }
  }
  return null
}

const quoteTotal = computed(() => {
  if (!quote.value?.totalAmountMinor) return ''
  return moneyLabel(quote.value.totalAmountMinor, quote.value.currency)
})

const quoteLines = computed(() => {
  const row = quote.value
  if (!row) return null
  const payload = quotePayload(row) || {}
  const base = row.baseAmountMinor ?? payload.baseAmountMinor
  const excess = row.excessAmountMinor ?? payload.excessAmountMinor
  const total = row.totalAmountMinor ?? payload.totalAmountMinor
  if (base == null && excess == null) return null
  const currency = row.currency || payload.currency || 'USD'
  return {
    base: base != null ? moneyLabel(base, currency) : '',
    excess: excess != null ? moneyLabel(excess, currency) : '',
    total: total != null ? moneyLabel(total, currency) : quoteTotal.value
  }
})

const retailPriceLabel = computed(() => {
  const row = props.pricing
  if (!row?.amountMinor) return ''
  return moneyLabel(row.amountMinor, row.currency)
})

function quoteBody() {
  const bags = Math.max(1, Number(bagCount.value) || 1)
  const body = { bagCount: bags }
  const weight = Number(estimatedWeightKgPerBag.value)
  if (Number.isFinite(weight) && weight > 0) {
    body.estimatedWeightKgPerBag = weight
  }
  return body
}

function stepIndex(key) {
  return stepOrder.indexOf(key)
}

function isStepDone(key) {
  return stepIndex(key) < stepIndex(step.value)
}

function isStepCurrent(key) {
  return step.value === key
}

function bumpBags(delta) {
  bagCount.value = Math.max(1, Number(bagCount.value || 1) + delta)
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

function hotelLabel(row) {
  if (!row) return ''
  return row.label || (row.area ? `${row.name} — ${row.area}` : row.name) || ''
}

function operatorLabel(row) {
  if (!row) return ''
  return row.label || (row.area ? `${row.name} — ${row.area}` : row.name) || ''
}

async function loadFlights() {
  try {
    const [intl, znz, hotelRows, operatorRows] = await Promise.all([
      api('/api/v1/public/flights?corridor=INTERNATIONAL_ARRIVAL'),
      api('/api/v1/public/flights?corridor=ZNZ'),
      api('/api/v1/public/hotels'),
      api('/api/v1/public/tour-operators')
    ])
    intlFlights.value = Array.isArray(intl) ? intl : []
    znzFlights.value = Array.isArray(znz) ? znz : []
    hotels.value = Array.isArray(hotelRows) ? hotelRows : []
    tourOperators.value = Array.isArray(operatorRows) ? operatorRows : []
  } catch {
    intlFlights.value = []
    znzFlights.value = []
    hotels.value = []
    tourOperators.value = []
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
    await notify.error(err.message || props.t.common.error)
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
    await notify.error(err.message || props.t.common.error)
    bookingForm.value.zanzibarHotel = ''
  }
}

async function onOperatorSelect(value) {
  if (value !== ADD) {
    bookingForm.value.tourOperator = value
    return
  }
  const entered = window.prompt(props.t.book.addOperatorPrompt, '')
  if (!entered || !entered.trim()) {
    bookingForm.value.tourOperator = ''
    return
  }
  try {
    const created = await api('/api/v1/tour-operators', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ name: entered.trim() })
    })
    if (!tourOperators.value.some((row) => row.name === created.name)) {
      tourOperators.value = [...tourOperators.value, created].sort(
        (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.name.localeCompare(b.name)
      )
    }
    bookingForm.value.tourOperator = created.name
  } catch (err) {
    await notify.error(err.message || props.t.common.error)
    bookingForm.value.tourOperator = ''
  }
}

function persistDraft() {
  saveBookingDraft({
    step: step.value,
    bagCount: bagCount.value,
    estimatedWeightKgPerBag: estimatedWeightKgPerBag.value,
    provider: provider.value,
    quote: quote.value,
    channel,
    bookingForm: { ...bookingForm.value }
  })
}

watch(
  [step, bagCount, estimatedWeightKgPerBag, provider, quote, bookingForm],
  () => {
    persistDraft()
  },
  { deep: true }
)

async function refreshQuoteForSignedInUser() {
  if (!props.signedIn) return false
  busy.value = true
  try {
    quote.value = await api('/api/v1/customer/quotations', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(quoteBody())
    })
    step.value = 'travel'
    await notify.info(props.t.book.resumeReady, { title: props.t.book.resumeTitle || 'Welcome back' })
    persistDraft()
    return true
  } catch (err) {
    await notify.error(err.message || props.t.common.error)
    return false
  } finally {
    busy.value = false
  }
}

function syncAcquisitionFromHash() {
  const query = readHashQuery()
  if (query.has('utm_source')) {
    acquisitionSource.value = (query.get('utm_source') || 'direct').trim() || 'direct'
  }
  if (query.has('ref')) referralCode.value = (query.get('ref') || '').trim()
}

onMounted(async () => {
  syncAcquisitionFromHash()
  window.addEventListener('hashchange', syncAcquisitionFromHash)
  await loadFlights()
  if (props.signedIn && quote.value && (step.value === 'quote' || step.value === 'travel')) {
    // Guest quote may not be usable after login — re-issue as customer quote.
    await refreshQuoteForSignedInUser()
  }
})

onUnmounted(() => {
  window.removeEventListener('hashchange', syncAcquisitionFromHash)
})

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

function goSignIn() {
  persistDraft()
  markReturnToBooking()
  emit('navigate', 'account')
}

async function createQuote() {
  quote.value = null
  booking.value = null
  payment.value = null

  const bags = Math.max(1, Number(bagCount.value) || 1)
  bagCount.value = bags
  const body = quoteBody()

  busy.value = true
  try {
    const path = props.signedIn ? '/api/v1/customer/quotations' : '/api/v1/quotations'
    quote.value = await api(path, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(body)
    })
    step.value = 'travel'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } catch (err) {
    await notify.error(err.message || props.t.common.error)
  } finally {
    busy.value = false
  }
}

async function goBaggageReview() {
  if (!quote.value?.id) {
    await notify.warn(props.t.common.needQuote)
    return
  }
  const stayError = validateStayDates()
  if (stayError) {
    await notify.warn(stayError)
    return
  }
  if (!bookingForm.value.zanzibarHotel?.trim()) {
    await notify.warn(props.t.book.hotelRequired)
    return
  }
  if (!props.signedIn) {
    step.value = 'travel'
    return
  }
  if (!termsAccepted.value) {
    await notify.warn(props.t.book.termsRequired)
    return
  }
  if (!personalEffectsDeclared.value) {
    await notify.warn(props.t.book.personalEffectsRequired)
    return
  }
  step.value = 'quote'
  persistDraft()
  window.scrollTo({ top: 0, behavior: 'smooth' })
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
  payment.value = null
  if (!quote.value?.id) {
    await notify.warn(props.t.common.needQuote)
    return
  }
  if (!props.signedIn) {
    step.value = 'travel'
    return
  }
  const stayError = validateStayDates()
  if (stayError) {
    await notify.warn(stayError)
    return
  }
  if (!bookingForm.value.zanzibarHotel?.trim()) {
    await notify.warn(props.t.book.hotelRequired)
    return
  }
  if (!termsAccepted.value) {
    await notify.warn(props.t.book.termsRequired)
    return
  }
  if (!personalEffectsDeclared.value) {
    await notify.warn(props.t.book.personalEffectsRequired)
    return
  }
  busy.value = true
  try {
    const weight = Number(estimatedWeightKgPerBag.value)
    booking.value = await saveBooking({
      quotationId: quote.value.id,
      ...bookingForm.value,
      channel,
      acquisitionSource: acquisitionSource.value || 'direct',
      referralCode: referralCode.value || null,
      estimatedBagCount: bagCount.value,
      estimatedWeightKgPerBag: Number.isFinite(weight) && weight > 0 ? weight : null,
      termsAccepted: true,
      personalEffectsDeclared: true
    })
    step.value = 'confirm'
    clearBookingDraft()
  } catch (err) {
    await notify.error(err.message || props.t.common.error)
  } finally {
    busy.value = false
  }
}

async function initiatePayment() {
  if (!booking.value?.id || !quote.value?.id) {
    await notify.error(props.t.common.error)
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
    await notify.error(err.message || props.t.common.error)
  } finally {
    busy.value = false
  }
}

function goBack() {
  if (step.value === 'travel') step.value = 'bags'
  else if (step.value === 'quote') step.value = 'travel'
  else if (step.value === 'confirm') step.value = 'quote'
}

function resetToBags() {
  quote.value = null
  booking.value = null
  payment.value = null
  bookingForm.value = emptyForm()
  step.value = 'bags'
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


    <!-- Step 1: Bags -->
    <div v-if="step === 'bags'" class="book-panel">
      <p v-if="t.book.corridor" class="corridor-chip">{{ t.book.corridor }}</p>
      <h3>{{ t.book.stepBagsTitle }}</h3>
      <p class="muted">{{ t.book.stepBagsLead }}</p>

      <p v-if="pricingLoading" class="muted">{{ t.pricing.loading }}</p>
      <div v-else-if="pricingError" class="account-gate">
        <button type="button" class="auth-submit" @click="emit('retry-pricing')">
          {{ t.book.retryPricing }}
        </button>
      </div>
      <p v-else-if="!pricing" class="muted">{{ t.book.emptyPricing }}</p>

      <template v-else>
        <aside class="quote-chip">
          <strong>{{ pricing.productName }}</strong>
          <span v-if="retailPriceLabel">{{ retailPriceLabel }} · {{ t.book.perBag }}</span>
        </aside>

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

        <div class="bag-row">
          <div>
            <label>{{ t.book.estimatedWeight }}</label>
            <p class="muted bag-hint">{{ t.book.estimatedWeightHint }}</p>
          </div>
          <input
            v-model.number="estimatedWeightKgPerBag"
            class="weight-input"
            type="number"
            min="0"
            step="0.1"
            :placeholder="t.book.estimatedWeightPlaceholder"
          />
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
        <p class="quote-total">{{ quoteLines?.total || quoteTotal }}</p>
        <dl v-if="quoteLines" class="quote-meta quote-lines">
          <div v-if="quoteLines.base">
            <dt>{{ t.book.quoteBase }}</dt>
            <dd>{{ quoteLines.base }}</dd>
          </div>
          <div v-if="quoteLines.excess">
            <dt>{{ t.book.quoteExcess }}</dt>
            <dd>{{ quoteLines.excess }}</dd>
          </div>
          <div>
            <dt>{{ t.book.quoteTotalLine }}</dt>
            <dd>{{ quoteLines.total }}</dd>
          </div>
        </dl>
        <dl class="quote-meta">
          <div>
            <dt>{{ t.book.product }}</dt>
            <dd>{{ quote.productName }}</dd>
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
        <button type="button" class="auth-submit secondary" @click="resetToBags">{{ t.book.changeSelection }}</button>
        <button type="button" class="auth-submit" :disabled="busy" @click="createBooking">{{ busy ? t.book.creating : t.book.continueTravel }}</button>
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
        <span>{{ quote.productName }} · {{ quote.bagCount }} {{ t.book.bags.toLowerCase() }}</span>
      </aside>

      <div v-if="!signedIn" class="account-gate">
        <h4>{{ t.book.needAccountTitle }}</h4>
        <p class="muted">{{ t.book.needAccount }}</p>
        <p class="muted">{{ t.book.quoteKept }}</p>
        <button type="button" class="auth-submit" @click="goSignIn">{{ t.book.signInCta }}</button>
      </div>

      <form v-else class="travel-form" novalidate @submit.prevent="goBaggageReview">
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
          <select
            :value="bookingForm.tourOperator"
            @change="onOperatorSelect($event.target.value)"
          >
            <option value="">{{ t.book.operatorPlaceholder }}</option>
            <option
              v-if="bookingForm.tourOperator && !tourOperators.some((row) => row.name === bookingForm.tourOperator)"
              :value="bookingForm.tourOperator"
            >
              {{ bookingForm.tourOperator }}
            </option>
            <option v-for="row in tourOperators" :key="row.id" :value="row.name">{{ operatorLabel(row) }}</option>
            <option :value="ADD">{{ t.book.addOperatorOption }}</option>
          </select>
          <label>{{ t.book.reference }}</label>
          <input v-model="bookingForm.bookingReference" />
          <label>{{ t.book.notes }}</label>
          <textarea v-model="bookingForm.notes" rows="3" />
        </fieldset>

        <fieldset class="travel-group">
          <legend>{{ t.book.declarationsTitle }}</legend>
          <label class="check-row">
            <input v-model="termsAccepted" type="checkbox" required />
            <span>{{ t.book.termsAccept }}</span>
          </label>
          <label class="check-row">
            <input v-model="personalEffectsDeclared" type="checkbox" required />
            <span>{{ t.book.personalEffects }}</span>
          </label>
        </fieldset>

        <div class="book-actions split-actions">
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
        <button type="button" class="auth-submit secondary" @click="resetToBags">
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
.weight-input {
  width: 7rem;
  text-align: right;
  font-weight: 700;
  color: var(--navy, #062b4f);
}
.quote-lines {
  margin-bottom: 0.75rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid color-mix(in srgb, currentColor 12%, transparent);
}

.corridor-chip {
  display: inline-block;
  margin: 0 0 0.75rem;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  background: rgba(0, 165, 232, 0.12);
  color: var(--navy, #062b4f);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
</style>
