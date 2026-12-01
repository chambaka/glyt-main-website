<script setup>
import { computed, onMounted, ref } from 'vue'
import { api } from '../api'
import DateField from '../components/DateField.vue'
import { usePartnerSession } from '../composables/usePartnerSession'
import { DEFAULT_NATIONALITY, NATIONALITY_OPTIONS } from '../nationalities'
import { partnerAuthHeaders } from '../partnerApi'

const props = defineProps({
  t: { type: Object, required: true },
  services: { type: Array, default: () => [] }
})

const {
  signedIn,
  partner,
  bookings,
  register,
  login,
  logout,
  loadMe,
  loadBookings,
  createBooking
} = usePartnerSession()

const mode = ref('login')
const panel = ref('bookings')
const localError = ref('')
const busy = ref(false)
const showPassword = ref(false)
const payment = ref(null)

const authForm = ref({
  legalName: '',
  country: 'TZ',
  contactPerson: '',
  email: '',
  phone: '',
  registrationDetails: '',
  password: ''
})

const bookingForm = ref({
  travellerFullName: '',
  travellerPhone: '',
  travellerEmail: '',
  travellerNationality: DEFAULT_NATIONALITY,
  travellerPassportNumber: '',
  serviceId: null,
  bagCount: 1,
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
  personalEffectsDeclared: false
})

const wholesaleHint = computed(() => {
  const rate = partner.value?.wholesaleRateMinor
  if (rate == null) return 'Wholesale rate pending assignment.'
  const currency = partner.value?.currency || 'USD'
  return `${currency} ${(Number(rate) / 100).toFixed(2)} per bag`
})

onMounted(async () => {
  if (signedIn.value) {
    await loadMe()
    if (signedIn.value) await loadBookings()
  }
  if (!bookingForm.value.serviceId && props.services?.length) {
    bookingForm.value.serviceId = props.services[0].id
  }
})

async function submitAuth() {
  localError.value = ''
  busy.value = true
  try {
    if (mode.value === 'register') {
      await register({ ...authForm.value })
      mode.value = 'login'
      localError.value = 'Registration submitted. Wait for admin approval, then sign in.'
    } else {
      await login(authForm.value.email, authForm.value.password)
      panel.value = 'bookings'
    }
  } catch (err) {
    localError.value = err.message || 'Something went wrong.'
  } finally {
    busy.value = false
  }
}

async function submitBooking() {
  localError.value = ''
  payment.value = null
  if (!bookingForm.value.termsAccepted || !bookingForm.value.personalEffectsDeclared) {
    localError.value = 'Accept terms and personal-effects declaration to continue.'
    return
  }
  busy.value = true
  try {
    const booking = await createBooking({
      ...bookingForm.value,
      estimatedBagCount: bookingForm.value.bagCount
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
  } catch (err) {
    localError.value = err.message || 'Could not create booking.'
  } finally {
    busy.value = false
  }
}

function signOut() {
  logout()
  mode.value = 'login'
  panel.value = 'bookings'
  payment.value = null
}
</script>

<template>
  <section class="section partner-page page-enter">
    <h2>Partner portal</h2>
    <p class="muted">Wholesale bookings for tour operators and hotels. Travellers referred with your code book retail on the public flow.</p>

    <div v-if="!signedIn" class="partner-auth cardish">
      <div class="partner-tabs" role="tablist">
        <button type="button" :class="{ active: mode === 'login' }" @click="mode = 'login'">Sign in</button>
        <button type="button" :class="{ active: mode === 'register' }" @click="mode = 'register'">Request access</button>
      </div>

      <form class="travel-form" @submit.prevent="submitAuth">
        <template v-if="mode === 'register'">
          <label>Legal name</label>
          <input v-model="authForm.legalName" required />
          <label>Country</label>
          <input v-model="authForm.country" required />
          <label>Contact person</label>
          <input v-model="authForm.contactPerson" required />
          <label>Registration details</label>
          <textarea v-model="authForm.registrationDetails" rows="3" />
        </template>
        <label>Email</label>
        <input v-model="authForm.email" type="email" required autocomplete="username" />
        <label>Phone</label>
        <input v-if="mode === 'register'" v-model="authForm.phone" type="tel" required />
        <label>Password</label>
        <div class="pwd-row">
          <input
            v-model="authForm.password"
            :type="showPassword ? 'text' : 'password'"
            required
            autocomplete="current-password"
          />
          <button class="ghost" type="button" @click="showPassword = !showPassword">
            {{ showPassword ? 'Hide' : 'Show' }}
          </button>
        </div>
        <p v-if="localError" class="form-error">{{ localError }}</p>
        <button type="submit" :disabled="busy">
          {{ mode === 'register' ? 'Submit request' : 'Sign in' }}
        </button>
      </form>
      <p class="muted tiny">Demo: partner@golyt.co.tz / Golyt#2026</p>
    </div>

    <div v-else class="partner-dash">
      <div class="partner-summary">
        <div>
          <strong>{{ partner?.legalName }}</strong>
          <p class="muted">{{ partner?.email }} · referral <code>{{ partner?.referralCode }}</code></p>
          <p class="muted">{{ wholesaleHint }}</p>
        </div>
        <div class="partner-actions">
          <button type="button" :class="{ ghost: panel !== 'bookings' }" @click="panel = 'bookings'">Bookings</button>
          <button type="button" :class="{ ghost: panel !== 'create' }" @click="panel = 'create'">New booking</button>
          <button class="ghost" type="button" @click="signOut">Sign out</button>
        </div>
      </div>

      <p v-if="localError" class="form-error">{{ localError }}</p>
      <p v-if="payment" class="muted">Payment {{ payment.status }} · {{ payment.currency }} {{ (payment.amountMinor / 100).toFixed(2) }}</p>

      <div v-if="panel === 'bookings'" class="cardish">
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

      <form v-else class="travel-form cardish" @submit.prevent="submitBooking">
        <h3>Book for a traveller</h3>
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

        <label>Service</label>
        <select v-model.number="bookingForm.serviceId" required>
          <option v-for="svc in services" :key="svc.id" :value="svc.id">{{ svc.name || svc.code }}</option>
        </select>
        <label>Bags</label>
        <input v-model.number="bookingForm.bagCount" type="number" min="1" required />

        <label>International arrival flight</label>
        <input v-model="bookingForm.internationalArrivalFlight" required />
        <label>KIA arrival date</label>
        <DateField v-model="bookingForm.kiaArrivalDate" required />
        <label>Zanzibar travel date</label>
        <DateField v-model="bookingForm.zanzibarTravelDate" required />
        <label>Zanzibar departure date</label>
        <DateField v-model="bookingForm.zanzibarDepartureDate" required />
        <label>Zanzibar hotel</label>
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

        <button type="submit" :disabled="busy">Create &amp; pay wholesale</button>
      </form>
    </div>
  </section>
</template>

<style scoped>
.partner-page {
  max-width: 920px;
}
.partner-auth,
.cardish {
  margin-top: 1.25rem;
  padding: 1.25rem;
  border: 1px solid color-mix(in srgb, currentColor 14%, transparent);
  border-radius: 12px;
  background: color-mix(in srgb, canvas 92%, transparent);
}
.partner-tabs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.partner-tabs button.active {
  font-weight: 700;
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
  border-bottom: 1px solid color-mix(in srgb, currentColor 10%, transparent);
}
.pwd-row {
  display: flex;
  gap: 0.5rem;
}
.check-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.form-error {
  color: #b42318;
}
.tiny {
  font-size: 0.85rem;
}
</style>
