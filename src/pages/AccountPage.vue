<script setup>
import { computed, ref, watch } from 'vue'
import { consumeReturnToBooking, hasBookingDraft } from '../bookingDraft'
import { formatDate } from '../format'
import { useSession } from '../composables/useSession'
import { DEFAULT_NATIONALITY, NATIONALITY_OPTIONS } from '../nationalities'
import { confirmDialog, notify } from '../dialog'
import { evaluatePassword } from '../passwordPolicy'
import { isValidEmail } from '../validation'

const props = defineProps({
  t: { type: Object, required: true }
})

const emit = defineEmits(['navigate'])

const {
  signedIn,
  profile,
  bookings,
  register,
  login,
  forgotPassword,
  resetPassword,
  logout,
  cancelBooking,
  loadBookings
} = useSession()

const authMode = ref('login')
const showPassword = ref(false)
const showForgot = ref(false)
const forgotStep = ref('request') // request | code | password
const forgotBusy = ref(false)
const forgotEmail = ref('')
const resetCode = ref('')
const resetPasswordValue = ref('')
const showResetPassword = ref(false)
const authForm = ref({
  fullName: '',
  email: '',
  phone: '',
  password: '',
  nationality: DEFAULT_NATIONALITY,
  passportNumber: ''
})
const cancellingId = ref(null)

const resetEval = computed(() =>
  evaluatePassword(resetPasswordValue.value, {
    email: (forgotEmail.value || authForm.value.email || '').trim(),
    name: ''
  })
)

watch(authMode, () => {
  showForgot.value = false
  forgotStep.value = 'request'
})

const pendingBooking = computed(() => hasBookingDraft())
const initials = computed(() => {
  const name = profile.value?.fullName?.trim() || ''
  if (!name) return '?'
  const parts = name.split(/\s+/).filter(Boolean)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
})

function statusLabel(status) {
  const key = String(status || '').toLowerCase()
  return props.t.account.status?.[key] || status || '—'
}

function resumeBooking() {
  consumeReturnToBooking()
  emit('navigate', 'book')
}

async function showAuthValidation(message) {
  await notify.warn(message, { title: 'Check your details' })
}

async function submitAuth() {
  const form = authForm.value
  const email = (form.email || '').trim()
  const password = form.password || ''

  if (authMode.value === 'register') {
    if (!(form.fullName || '').trim()) {
      await showAuthValidation('Please enter your full name.')
      return
    }
    if (!(form.phone || '').trim()) {
      await showAuthValidation('Please enter your phone number.')
      return
    }
    if (!(form.passportNumber || '').trim()) {
      await showAuthValidation('Please enter your passport number.')
      return
    }
  }

  if (!email) {
    await showAuthValidation('Please enter your email address.')
    return
  }
  if (!isValidEmail(email)) {
    await showAuthValidation('Please enter a valid email address.')
    return
  }
  if (!password) {
    await showAuthValidation('Please enter your password.')
    return
  }

  try {
    if (authMode.value === 'register') {
      await register({ ...form, email })
      await notify.success('Your account is ready.', { title: 'Welcome' })
    } else {
      await login(email, password)
    }
    if (consumeReturnToBooking() || hasBookingDraft()) {
      emit('navigate', 'book')
    }
  } catch (err) {
    await notify.error(err.message || props.t.common.error, {
      title: authMode.value === 'register' ? 'Registration failed' : 'Sign in failed'
    })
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
      { title: props.t.account.forgotEmailTitle }
    )
    forgotStep.value = 'code'
  } catch (err) {
    await notify.error(err.message || props.t.common.error, { title: props.t.account.forgotEmailTitle })
  } finally {
    forgotBusy.value = false
  }
}

function continueWithCode() {
  const code = resetCode.value.trim()
  if (!code) {
    notify.warn(props.t.account.emailCodeRequired, { title: props.t.account.emailCode })
    return
  }
  forgotStep.value = 'password'
}

async function applyReset() {
  if (!resetEval.value.valid) {
    await notify.warn(resetEval.value.firstError, { title: props.t.account.passwordRequirements })
    return
  }
  forgotBusy.value = true
  try {
    const body = await resetPassword(resetCode.value.trim(), resetPasswordValue.value)
    await notify.success(body.message, { title: props.t.account.passwordUpdated })
    showForgot.value = false
    forgotStep.value = 'request'
    authForm.value.password = ''
    authMode.value = 'login'
  } catch (err) {
    await notify.error(err.message || props.t.common.error, { title: props.t.account.passwordUpdated })
  } finally {
    forgotBusy.value = false
  }
}

async function onCancel(id) {
  const ok = await confirmDialog({
    title: 'Cancel booking',
    message: 'Cancel this booking? This cannot be undone from the website.',
    confirmLabel: 'Cancel booking',
    cancelLabel: 'Keep booking',
    tone: 'danger'
  })
  if (!ok) return
  cancellingId.value = id
  try {
    await cancelBooking(id)
    await notify.success('Booking cancelled.')
  } catch (err) {
    await notify.error(err.message || props.t.common.error)
  } finally {
    cancellingId.value = null
  }
}

async function refresh() {
  try {
    await loadBookings()
  } catch (err) {
    await notify.error(err.message || props.t.common.error)
  }
}

if (signedIn.value) {
  refresh()
}
</script>

<template>
  <section class="section account-page page-enter">
    <h2>{{ t.account.title }}</h2>
    <p class="lead">{{ signedIn ? t.account.leadSignedIn : t.account.leadGuest }}</p>
    <template v-if="!signedIn">
      <div v-if="pendingBooking" class="account-gate book-resume-banner">
        <h3>{{ t.book.needAccountTitle }}</h3>
        <p class="muted">{{ t.book.quoteKept }}</p>
      </div>
      <div class="auth-shell">
        <div class="auth-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            :aria-selected="authMode === 'login'"
            :class="{ on: authMode === 'login' }"
            @click="authMode = 'login'"
          >
            {{ t.account.signIn }}
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="authMode === 'register'"
            :class="{ on: authMode === 'register' }"
            @click="authMode = 'register'"
          >
            {{ t.account.register }}
          </button>
        </div>

        <form class="auth-card" novalidate @submit.prevent="submitAuth">
          <template v-if="authMode === 'register'">
            <label>{{ t.account.fullName }}</label>
            <input v-model="authForm.fullName" required />
            <label>{{ t.account.phone }}</label>
            <input v-model="authForm.phone" required />
            <label>{{ t.account.nationality }}</label>
            <select v-model="authForm.nationality" required>
              <option v-for="opt in NATIONALITY_OPTIONS" :key="opt.code" :value="opt.code">{{ opt.label }}</option>
            </select>
            <label>{{ t.account.passport }}</label>
            <input v-model="authForm.passportNumber" required />
          </template>

          <label>{{ t.account.email }}</label>
          <input v-model="authForm.email" type="email" autocomplete="email" required />

          <label>{{ t.account.password }}</label>
          <div class="password-field">
            <input
              v-model="authForm.password"
              :type="showPassword ? 'text' : 'password'"
              :autocomplete="authMode === 'register' ? 'new-password' : 'current-password'"
              required
            />
            <button
              class="password-toggle"
              type="button"
              :aria-label="showPassword ? t.account.hidePassword : t.account.showPassword"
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

          <div class="auth-actions-row">
            <button class="auth-submit" type="submit">
              {{ authMode === 'register' ? t.account.createAccount : t.account.signIn }}
            </button>
            <button
              v-if="authMode === 'login'"
              class="forgot-link"
              type="button"
              @click="openForgot"
            >
              {{ t.account.forgotPassword }}
            </button>
          </div>

          <div v-if="authMode === 'login' && showForgot" class="forgot-panel">
            <template v-if="forgotStep === 'request'">
              <label>{{ t.account.forgotEmail }}</label>
              <input v-model="forgotEmail" type="email" :placeholder="authForm.email" />
              <p class="muted tiny">{{ t.account.forgotHint }}</p>
              <button class="auth-submit secondary" type="button" :disabled="forgotBusy" @click="sendResetEmail">
                {{ forgotBusy ? t.account.sendingCode : t.account.sendEmailCode }}
              </button>
            </template>
            <template v-else-if="forgotStep === 'code'">
              <label>{{ t.account.emailCode }}</label>
              <input
                v-model="resetCode"
                type="text"
                inputmode="text"
                autocomplete="one-time-code"
                maxlength="8"
                :placeholder="t.account.emailCodePlaceholder"
              />
              <p class="muted tiny">{{ t.account.emailCodeHint }}</p>
              <div class="auth-actions-row">
                <button class="auth-submit" type="button" @click="continueWithCode">
                  {{ t.account.continueToPassword }}
                </button>
                <button class="forgot-link" type="button" :disabled="forgotBusy" @click="sendResetEmail">
                  {{ t.account.resendEmail }}
                </button>
              </div>
            </template>
            <template v-else>
              <label>{{ t.account.newPassword }}</label>
              <div class="password-field">
                <input
                  v-model="resetPasswordValue"
                  :type="showResetPassword ? 'text' : 'password'"
                  autocomplete="new-password"
                />
                <button
                  class="password-toggle"
                  type="button"
                  :aria-label="showResetPassword ? t.account.hidePassword : t.account.showPassword"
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
                <button
                  class="auth-submit"
                  type="button"
                  :disabled="forgotBusy || !resetEval.valid"
                  @click="applyReset"
                >
                  {{ forgotBusy ? t.account.savingPassword : t.account.setNewPassword }}
                </button>
                <button class="forgot-link" type="button" @click="forgotStep = 'code'">
                  {{ t.account.backToCode }}
                </button>
              </div>
            </template>
          </div>
        </form>
      </div>
    </template>

    <template v-else>
      <div class="account-profile">
        <div class="account-avatar" aria-hidden="true">{{ initials }}</div>
        <div class="account-profile-copy">
          <h3>{{ profile?.fullName }}</h3>
          <p class="muted">
            <span>{{ profile?.email }}</span>
            <span v-if="profile?.phone" class="account-sep">·</span>
            <span v-if="profile?.phone">{{ profile.phone }}</span>
          </p>
        </div>
        <button class="account-signout" type="button" @click="logout()">{{ t.account.signOut }}</button>
      </div>

      <div v-if="pendingBooking" class="account-gate book-resume-banner">
        <h3>{{ t.book.resumeTitle }}</h3>
        <p class="muted">{{ t.book.resumeBody }}</p>
        <button type="button" class="auth-submit" @click="resumeBooking">{{ t.book.resumeCta }}</button>
      </div>

      <div class="bookings-head">
        <div>
          <h3 class="bookings-title">{{ t.account.bookings }}</h3>
          <p class="muted bookings-sub">
            {{
              bookings.length
                ? t.account.bookingsCount.replace('{n}', String(bookings.length))
                : t.account.noBookings
            }}
          </p>
        </div>
        <button
          v-if="bookings.length"
          type="button"
          class="auth-submit bookings-cta"
          @click="emit('navigate', 'book')"
        >
          {{ t.account.bookAnotherCta }}
        </button>
      </div>

      <div v-if="!bookings.length" class="bookings-empty">
        <p>{{ t.account.noBookingsBody }}</p>
        <button type="button" class="auth-submit" @click="emit('navigate', 'book')">
          {{ t.account.bookCta }}
        </button>
      </div>

      <ul v-else class="booking-list">
        <li v-for="booking in bookings" :key="booking.id" class="booking-item">
          <header class="booking-item-top">
            <div>
              <p class="booking-number">{{ booking.bookingNumber }}</p>
              <p v-if="booking.internationalArrivalFlight" class="booking-flight muted">
                {{ booking.internationalArrivalFlight }}
              </p>
            </div>
            <span class="booking-status" :data-status="String(booking.status || '').toLowerCase()">
              {{ statusLabel(booking.status) }}
            </span>
          </header>

          <div class="booking-journey" aria-label="Trip dates">
            <div class="booking-leg">
              <span class="booking-leg-label">{{ t.account.legKia }}</span>
              <strong>{{ formatDate(booking.kiaArrivalDate) }}</strong>
            </div>
            <span class="booking-journey-arrow" aria-hidden="true" />
            <div class="booking-leg">
              <span class="booking-leg-label">{{ t.account.legZnz }}</span>
              <strong>{{ formatDate(booking.zanzibarTravelDate) }}</strong>
            </div>
            <template v-if="booking.zanzibarDepartureDate">
              <span class="booking-journey-arrow" aria-hidden="true" />
              <div class="booking-leg">
                <span class="booking-leg-label">{{ t.account.depart }}</span>
                <strong>{{ formatDate(booking.zanzibarDepartureDate) }}</strong>
              </div>
            </template>
          </div>

          <p v-if="booking.zanzibarHotel" class="booking-hotel muted">
            {{ booking.zanzibarHotel }}
          </p>

          <p v-if="booking.status === 'OPEN'" class="ok booking-next">
            {{ t.account.openNext }}
          </p>
          <p v-else-if="booking.status === 'PENDING_PAYMENT'" class="muted booking-next">
            {{ t.account.pendingPay }}
          </p>

          <details class="booking-details">
            <summary>{{ t.account.receipt }}</summary>
            <dl class="booking-receipt">
              <div>
                <dt>{{ t.account.fullName }}</dt>
                <dd>{{ booking.customerName || '—' }}</dd>
              </div>
              <div v-if="booking.zanzibarHotel">
                <dt>{{ t.book.hotel }}</dt>
                <dd>{{ booking.zanzibarHotel }}</dd>
              </div>
              <div v-if="booking.zanzibarDepartureDate">
                <dt>{{ t.account.depart }}</dt>
                <dd>{{ formatDate(booking.zanzibarDepartureDate) }}</dd>
              </div>
              <div v-if="booking.bookingReference">
                <dt>{{ t.book.reference }}</dt>
                <dd>{{ booking.bookingReference }}</dd>
              </div>
              <div v-if="booking.notes">
                <dt>{{ t.book.notes }}</dt>
                <dd>{{ booking.notes }}</dd>
              </div>
            </dl>
          </details>

          <div v-if="booking.status === 'OPEN' || booking.status === 'PENDING_PAYMENT'" class="booking-actions">
            <button
              v-if="booking.status === 'OPEN'"
              class="auth-submit secondary"
              type="button"
              @click="emit('navigate', 'track')"
            >
              {{ t.account.trackCta }}
            </button>
            <button
              v-if="booking.status === 'PENDING_PAYMENT'"
              class="auth-submit"
              type="button"
              @click="emit('navigate', 'book')"
            >
              {{ t.book.payStub }}
            </button>
            <button
              class="auth-submit secondary"
              type="button"
              :disabled="cancellingId === booking.id"
              @click="onCancel(booking.id)"
            >
              {{ cancellingId === booking.id ? t.account.cancelling : t.account.cancel }}
            </button>
          </div>
        </li>
      </ul>
    </template>
  </section>
</template>
