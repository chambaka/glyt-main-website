<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { api } from '../api'
import DateField from '../components/DateField.vue'
import { usePartnerSession } from '../composables/usePartnerSession'
import { DEFAULT_NATIONALITY, NATIONALITY_OPTIONS } from '../nationalities'
import { partnerAuthHeaders } from '../partnerApi'
import { notify } from '../dialog'
import { evaluatePassword } from '../passwordPolicy'

defineProps({
  t: { type: Object, required: true }
})

const {
  signedIn,
  partner,
  bookings,
  dashboard,
  customers,
  payments,
  register,
  login,
  forgotPassword,
  resetPassword,
  logout,
  loadMe,
  loadBookings,
  loadDashboard,
  loadCustomers,
  loadPayments,
  createBooking
} = usePartnerSession()

const mode = ref('login')
const panel = ref('dashboard')
const busy = ref(false)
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
  country: 'TZ',
  contactPerson: '',
  email: '',
  phone: '',
  registrationDetails: '',
  password: ''
})

const resetEval = computed(() =>
  evaluatePassword(resetPasswordValue.value, {
    email: (forgotEmail.value || authForm.value.email || '').trim(),
    name: authForm.value.legalName || ''
  })
)

watch(mode, () => {
  showForgot.value = false
  forgotStep.value = 'request'
})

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

async function refreshPanel(name) {
  if (!signedIn.value) return
  if (name === 'dashboard' || name === 'reports') await loadDashboard()
  if (name === 'bookings') await loadBookings()
  if (name === 'customers') await loadCustomers()
  if (name === 'revenue') await loadPayments()
}

watch(panel, (name) => {
  refreshPanel(name)
})

onMounted(async () => {
  if (signedIn.value) {
    await loadMe()
    if (signedIn.value) {
      await refreshPanel(panel.value)
      if (panel.value !== 'bookings') await loadBookings()
    }
  }
})

async function submitAuth() {
  busy.value = true
  try {
    if (mode.value === 'register') {
      await register({ ...authForm.value })
      mode.value = 'login'
      await notify.success(
        'Registration submitted. Wait for admin approval, then sign in.',
        { title: 'Request received' }
      )
    } else {
      await login(authForm.value.email, authForm.value.password)
      panel.value = 'dashboard'
      await loadDashboard()
      await notify.success('Signed in to the partner portal.')
    }
  } catch (err) {
    await notify.error(err.message || 'Something went wrong.', {
      title: mode.value === 'register' ? 'Registration failed' : 'Sign in failed'
    })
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
  if (!bookingForm.value.termsAccepted || !bookingForm.value.personalEffectsDeclared) {
    await notify.warn('Accept terms and personal-effects declaration to continue.')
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
}
</script>

<template>
  <section class="section partner-page page-enter">
    <h2>Business Partner portal</h2>
    <p class="muted">
      Book guests who arrive at Kilimanjaro, safari travel-light, and receive luggage at their Zanzibar hotel — at your wholesale rate.
      Referred travellers still book retail on the public site with your code.
    </p>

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
        <div class="auth-actions-row">
          <button type="submit" :disabled="busy">
            {{ mode === 'register' ? 'Submit request' : 'Sign in' }}
          </button>
          <button
            v-if="mode === 'login'"
            class="forgot-link"
            type="button"
            @click="openForgot"
          >
            Forgot password
          </button>
        </div>

        <div v-if="mode === 'login' && showForgot" class="forgot-panel">
          <template v-if="forgotStep === 'request'">
            <label>Email for reset</label>
            <input v-model="forgotEmail" type="email" :placeholder="authForm.email" />
            <p class="muted tiny">We send a short code to this email address.</p>
            <button class="ghost" type="button" :disabled="forgotBusy" @click="sendResetEmail">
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
              <button type="button" @click="continueWithCode">Continue</button>
              <button class="forgot-link" type="button" :disabled="forgotBusy" @click="sendResetEmail">
                Resend email
              </button>
            </div>
          </template>
          <template v-else>
            <label>New password</label>
            <div class="pwd-row">
              <input
                v-model="resetPasswordValue"
                :type="showResetPassword ? 'text' : 'password'"
                autocomplete="new-password"
              />
              <button class="ghost" type="button" @click="showResetPassword = !showResetPassword">
                {{ showResetPassword ? 'Hide' : 'Show' }}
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
              <button type="button" :disabled="forgotBusy || !resetEval.valid" @click="applyReset">
                {{ forgotBusy ? 'Saving…' : 'Set new password' }}
              </button>
              <button class="forgot-link" type="button" @click="forgotStep = 'code'">
                Back to email code
              </button>
            </div>
          </template>
        </div>
      </form>
      <p class="muted tiny">Demo: partner@golyt.co.tz / Golyt#2026</p>
    </div>

    <div v-else class="partner-dash" :style="headerStyle">
      <div class="partner-summary">
        <div>
          <strong>{{ partnerTitle }}</strong>
          <p class="muted">{{ partner?.email }} · referral <code>{{ partner?.referralCode }}</code></p>
          <p class="muted">{{ wholesaleHint }}</p>
        </div>
        <div class="partner-actions">
          <button
            v-for="item in navItems"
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
        <h3>Settings</h3>
        <dl class="settings-grid">
          <div>
            <dt class="muted tiny">Display name</dt>
            <dd>{{ partner?.displayName || partner?.legalName || '—' }}</dd>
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
        </dl>
      </div>

      <form v-else-if="panel === 'create'" class="travel-form cardish" @submit.prevent="submitBooking">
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
  border: 1px solid color-mix(in srgb, currentColor 10%, transparent);
  border-radius: 10px;
}
.kpi strong {
  font-size: 1.35rem;
}
.settings-grid {
  display: grid;
  gap: 0.85rem;
  margin: 0.75rem 0 0;
}
.settings-grid dd {
  margin: 0.15rem 0 0;
}
.pwd-row {
  display: flex;
  gap: 0.5rem;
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
  border-radius: 10px;
  border: 1px solid rgba(0, 165, 232, 0.28);
  background: rgba(0, 165, 232, 0.08);
}
.wholesale-preview p {
  margin: 0.2rem 0;
}
</style>
