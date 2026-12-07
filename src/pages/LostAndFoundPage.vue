<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { api, authHeaders } from '../api'
import { notify } from '../dialog'

const props = defineProps({
  t: { type: Object, required: true }
})

const emit = defineEmits(['navigate'])

const path = ref('GOLYT')
const busy = ref(false)
const success = ref(null)
const honeypot = ref('')

const form = reactive({
  fullName: '',
  phone: '',
  email: '',
  lastSeenLocation: 'KIA',
  bagDescription: '',
  photoNote: '',
  details: '',
  consent: false,
  bagCode: '',
  bookingNumber: '',
  travelDate: '',
  airlineFlight: '',
  arrivalDate: '',
  hotelName: ''
})

function readHashQuery() {
  const raw = (window.location.hash || '').replace(/^#\/?/, '')
  const query = raw.includes('?') ? raw.slice(raw.indexOf('?') + 1) : ''
  return new URLSearchParams(query)
}

onMounted(() => {
  const bag = (readHashQuery().get('bag') || '').trim()
  if (bag) {
    path.value = 'GOLYT'
    form.bagCode = bag
  }
})

const copy = computed(() => props.t.lostAndFound || {})
const locations = computed(() => copy.value.locations || [
  { value: 'KIA', label: 'KIA / JRO' },
  { value: 'IN_TRANSIT', label: 'In transit' },
  { value: 'ZNZ', label: 'Zanzibar (ZNZ)' },
  { value: 'HOTEL', label: 'Hotel' },
  { value: 'OTHER', label: 'Other' }
])

async function submit() {
  if (busy.value) return
  if (!form.consent) {
    await notify.warn(copy.value.consentRequired || props.t.common.error)
    return
  }
  busy.value = true
  success.value = null
  try {
    const body = {
      path: path.value,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      lastSeenLocation: form.lastSeenLocation,
      bagDescription: form.bagDescription.trim(),
      photoNote: form.photoNote.trim() || null,
      details: form.details.trim() || null,
      consent: form.consent,
      honeypot: honeypot.value,
      bagCode: path.value === 'GOLYT' ? (form.bagCode.trim() || null) : null,
      bookingNumber: path.value === 'GOLYT' ? (form.bookingNumber.trim() || null) : null,
      travelDate: path.value === 'GOLYT' ? (form.travelDate.trim() || null) : null,
      airlineFlight: path.value === 'NON_GOLYT' ? (form.airlineFlight.trim() || null) : null,
      arrivalDate: path.value === 'NON_GOLYT' ? (form.arrivalDate.trim() || null) : null,
      hotelName: path.value === 'NON_GOLYT' ? (form.hotelName.trim() || null) : null
    }
    const result = await api('/api/v1/public/lost-and-found', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(body)
    })
    success.value = result
    await notify.success(copy.value.sent || result.message)
  } catch (err) {
    await notify.error(err.message || props.t.common.error)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="section page-enter lost-found">
    <h2>{{ copy.title }}</h2>
    <p class="lead">{{ copy.lead }}</p>

    <div v-if="success" class="panel accent success-panel">
      <h3>{{ copy.successTitle }}</h3>
      <p>{{ copy.successBody }}</p>
      <p class="case-ref">
        <span class="muted">{{ copy.caseLabel }}</span>
        <strong>{{ success.caseNumber }}</strong>
      </p>
      <p class="muted">{{ copy.followUp }}</p>
      <div class="actions solid">
        <button type="button" class="secondary" @click="emit('navigate', 'support')">
          {{ copy.supportCta || t.nav.support }}
        </button>
        <button type="button" @click="emit('navigate', 'contact')">
          {{ copy.contactCta || t.nav.contact }}
        </button>
      </div>
    </div>

    <form v-else class="panel" @submit.prevent="submit">
      <div class="path-toggle" role="group" :aria-label="copy.pathLabel">
        <button
          type="button"
          :class="{ on: path === 'GOLYT' }"
          @click="path = 'GOLYT'"
        >
          {{ copy.pathGolyt }}
        </button>
        <button
          type="button"
          :class="{ on: path === 'NON_GOLYT' }"
          @click="path = 'NON_GOLYT'"
        >
          {{ copy.pathOther }}
        </button>
      </div>
      <p class="muted path-hint">{{ path === 'GOLYT' ? copy.golytHint : copy.otherHint }}</p>

      <label>{{ copy.fullName }}</label>
      <input v-model="form.fullName" autocomplete="name" required />

      <div class="split-fields">
        <div>
          <label>{{ copy.phone }}</label>
          <input v-model="form.phone" type="tel" autocomplete="tel" required />
        </div>
        <div>
          <label>{{ copy.email }}</label>
          <input v-model="form.email" type="email" autocomplete="email" required />
        </div>
      </div>

      <label>{{ copy.lastSeen }}</label>
      <select v-model="form.lastSeenLocation" required>
        <option v-for="loc in locations" :key="loc.value" :value="loc.value">{{ loc.label }}</option>
      </select>

      <label>{{ copy.bagDescription }}</label>
      <textarea v-model="form.bagDescription" rows="3" required :placeholder="copy.bagDescriptionHint" />

      <label>{{ copy.photoNote }}</label>
      <input v-model="form.photoNote" :placeholder="copy.photoNoteHint" />

      <template v-if="path === 'GOLYT'">
        <div class="split-fields">
          <div>
            <label>{{ copy.bagCode }}</label>
            <input v-model="form.bagCode" :placeholder="copy.bagCodeHint" />
          </div>
          <div>
            <label>{{ copy.bookingNumber }}</label>
            <input v-model="form.bookingNumber" :placeholder="copy.bookingNumberHint" />
          </div>
        </div>
        <label>{{ copy.travelDate }}</label>
        <input v-model="form.travelDate" type="date" />
      </template>

      <template v-else>
        <label>{{ copy.airlineFlight }}</label>
        <input v-model="form.airlineFlight" required :placeholder="copy.airlineFlightHint" />
        <div class="split-fields">
          <div>
            <label>{{ copy.arrivalDate }}</label>
            <input v-model="form.arrivalDate" type="date" required />
          </div>
          <div>
            <label>{{ copy.hotelName }}</label>
            <input v-model="form.hotelName" :placeholder="copy.hotelNameHint" />
          </div>
        </div>
      </template>

      <label>{{ copy.details }}</label>
      <textarea v-model="form.details" rows="3" :placeholder="copy.detailsHint" />

      <label class="hp" aria-hidden="true">
        <span>Company</span>
        <input v-model="honeypot" tabindex="-1" autocomplete="off" />
      </label>

      <label class="consent">
        <input v-model="form.consent" type="checkbox" required />
        <span>{{ copy.consent }}</span>
      </label>

      <button class="auth-submit" type="submit" :disabled="busy">
        {{ busy ? copy.sending : copy.submit }}
      </button>
    </form>
  </section>
</template>

<style scoped>
.path-toggle {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}
.path-toggle button {
  border: 1px solid var(--line, #e2e8f0);
  background: #fff;
  color: var(--navy, #071c37);
  border-radius: 10px;
  padding: 0.7rem 0.85rem;
  font-weight: 650;
  cursor: pointer;
}
.path-toggle button.on {
  background: var(--navy, #071c37);
  color: #fff;
  border-color: var(--navy, #071c37);
}
.path-hint {
  margin: 0 0 1rem;
}
.split-fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
}
.consent {
  display: flex;
  gap: 0.65rem;
  align-items: flex-start;
  margin: 0.85rem 0 1rem;
  font-size: 0.92rem;
}
.consent input {
  margin-top: 0.2rem;
}
.hp {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
.success-panel .case-ref {
  display: flex;
  gap: 0.55rem;
  align-items: baseline;
  font-size: 1.05rem;
}
@media (max-width: 640px) {
  .split-fields,
  .path-toggle {
    grid-template-columns: 1fr;
  }
}
</style>
