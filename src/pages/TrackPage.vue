<script setup>
import { onMounted, ref } from 'vue'
import { api } from '../api'
import { formatDateTime } from '../format'
import { notify } from '../dialog'

const props = defineProps({
  t: { type: Object, required: true }
})
const emit = defineEmits(['navigate'])

const trackCode = ref('')
const trackToken = ref('')
const result = ref(null)
const loading = ref(false)

function readHashQuery() {
  const raw = (window.location.hash || '').replace(/^#\/?/, '')
  const query = raw.includes('?') ? raw.slice(raw.indexOf('?') + 1) : ''
  return new URLSearchParams(query)
}

onMounted(() => {
  const q = readHashQuery()
  const code = (q.get('code') || '').trim()
  const token = (q.get('token') || '').trim()
  if (code) trackCode.value = code
  if (token) trackToken.value = token
})

async function loadTrack() {
  result.value = null
  if (!trackCode.value.trim() || !trackToken.value.trim()) {
    await notify.warn(props.t.common.error)
    return
  }
  loading.value = true
  try {
    const code = encodeURIComponent(trackCode.value.trim())
    const token = encodeURIComponent(trackToken.value.trim())
    result.value = await api(`/api/v1/public/track/${code}/${token}`)
  } catch (err) {
    await notify.error(err.message || props.t.common.error)
  } finally {
    loading.value = false
  }
}

function openPrintable() {
  if (!trackCode.value.trim() || !trackToken.value.trim()) return
  window.open(
    `/track/${encodeURIComponent(trackCode.value.trim())}/${encodeURIComponent(trackToken.value.trim())}`,
    '_blank'
  )
}
</script>

<template>
  <section class="section page-enter">
    <h2>{{ t.track.title }}</h2>
    <p class="lead">{{ t.track.lead }}</p>

    <form class="panel" @submit.prevent="loadTrack">
      <label>{{ t.track.code }}</label>
      <input v-model="trackCode" placeholder="BG-000123" required />
      <label>{{ t.track.token }}</label>
      <input v-model="trackToken" required />
      <div class="actions solid">
        <button type="submit">{{ loading ? '…' : t.track.submit }}</button>
        <button class="secondary" type="button" @click="openPrintable">{{ t.track.openPage }}</button>
      </div>
    </form>

    <ol v-if="t.track.milestones?.length" class="milestone-legend panel">
      <li v-for="(label, index) in t.track.milestones" :key="label">
        <span class="milestone-n">{{ index + 1 }}</span>
        {{ label }}
      </li>
    </ol>

    <div v-if="result" class="panel accent">
      <h3>{{ result.bagCode }}</h3>
      <p class="status-line">{{ result.status }}</p>
      <p class="muted">{{ t.track.updated }} {{ formatDateTime(result.lastUpdated) }}</p>

      <h4>{{ t.track.timeline }}</h4>
      <ol class="timeline">
        <li v-for="(step, index) in result.timeline" :key="index" :class="{ done: step.done }">
          <span>{{ step.done ? '●' : '○' }}</span>
          {{ step.label }}
        </li>
      </ol>

      <h4>{{ t.track.pickup }}</h4>
      <p>{{ result.pickup?.name }}</p>
      <p class="muted">{{ result.pickup?.place }}</p>
      <p v-if="result.pickup?.hours" class="muted">{{ result.pickup.hours }}</p>
      <p v-if="result.pickup?.phone" class="muted"><a :href="`tel:${result.pickup.phone}`">{{ result.pickup.phone }}</a></p>
    </div>

    <div class="track-extras">
      <div class="panel stub">
        <h3>{{ t.track.itineraryTitle }}</h3>
        <p class="muted">{{ t.track.itineraryBody }}</p>
        <p>{{ t.track.itineraryStub }}</p>
      </div>
      <div class="panel stub">
        <h3>{{ t.track.notificationsTitle }}</h3>
        <p class="muted">{{ t.track.notificationsBody }}</p>
        <p>{{ t.track.notificationsStub }}</p>
      </div>
    </div>

    <p class="track-support">
      <button type="button" class="ghost" @click="emit('navigate', 'support')">
        {{ t.track.supportCta }}
      </button>
      <button type="button" class="ghost" @click="emit('navigate', 'lost-and-found')">
        {{ t.nav.lostAndFound }}
      </button>
    </p>
  </section>
</template>

<style scoped>
.milestone-legend {
  list-style: none;
  margin: 1rem 0 0;
  padding: 1rem 1.1rem;
  display: grid;
  gap: 0.45rem;
}
.milestone-legend li {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--navy, #062b4f);
}
.milestone-n {
  display: inline-grid;
  place-items: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background: rgba(0, 165, 232, 0.16);
  color: var(--navy, #062b4f);
  font-size: 0.75rem;
}
.track-extras {
  display: grid;
  gap: 1rem;
  margin-top: 1rem;
}
@media (min-width: 720px) {
  .track-extras {
    grid-template-columns: 1fr 1fr;
  }
}
.stub {
  background: color-mix(in srgb, var(--mist, #e8f4fa) 55%, #fff);
}
.track-support {
  margin-top: 1.25rem;
}
</style>
