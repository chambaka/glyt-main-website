<script setup>
import { computed, onMounted, ref } from 'vue'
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
  const token = (q.get('token') || q.get('access') || '').trim()
  if (code) trackCode.value = code
  if (token) trackToken.value = token
})

const activeIndex = computed(() => {
  if (!result.value?.timeline?.length) return -1
  const timeline = result.value.timeline
  let lastDone = -1
  timeline.forEach((step, index) => {
    if (step.done) lastDone = index
  })
  return lastDone
})

const previewMilestones = computed(() => props.t.track.milestones || [])

async function loadTrack() {
  result.value = null
  if (!trackCode.value.trim() || !trackToken.value.trim()) {
    await notify.warn(props.t.track.missingFields || 'Please fill in all required fields.', {
      title: 'Check your details'
    })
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
</script>

<template>
  <section class="section track-page page-enter">
    <div class="track-shell">
      <h2>{{ t.track.title }}</h2>
      <p class="lead">{{ t.track.lead }}</p>

      <form class="track-form" novalidate @submit.prevent="loadTrack">
        <div class="track-fields">
          <div class="track-field">
            <label for="track-code">{{ t.track.code }}</label>
            <input
              id="track-code"
              v-model="trackCode"
              :placeholder="t.track.codePlaceholder"
              autocomplete="off"
              required
            />
          </div>
          <div class="track-field">
            <label for="track-access">{{ t.track.token }}</label>
            <input
              id="track-access"
              v-model="trackToken"
              :placeholder="t.track.tokenPlaceholder"
              autocomplete="off"
              required
            />
          </div>
        </div>
        <button type="submit" :disabled="loading">
          {{ loading ? '…' : t.track.submit }}
        </button>
      </form>

      <div class="track-journey">
        <h3>{{ t.track.journeyTitle }}</h3>

        <div v-if="result" class="track-result-meta">
          <p class="track-bag">{{ result.bagCode }}</p>
          <p class="track-status">
            <span>{{ t.track.statusLabel }}:</span>
            {{ result.status }}
          </p>
          <p v-if="result.lastUpdated" class="muted">
            {{ t.track.updated }} {{ formatDateTime(result.lastUpdated) }}
          </p>
        </div>

        <ol class="track-steps" :class="{ live: !!result }">
          <li
            v-for="(label, index) in (result?.timeline?.length ? result.timeline.map((s) => s.label) : previewMilestones)"
            :key="`${label}-${index}`"
            :class="{
              done: result ? !!result.timeline?.[index]?.done : false,
              current: result && activeIndex === index,
              preview: !result
            }"
          >
            <span class="track-step-n">{{ index + 1 }}</span>
            <span class="track-step-label">{{ label }}</span>
          </li>
        </ol>

        <div v-if="result?.pickup?.name" class="track-pickup">
          <h4>{{ t.track.pickup }}</h4>
          <p>{{ result.pickup.name }}</p>
          <p v-if="result.pickup.place" class="muted">{{ result.pickup.place }}</p>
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
    </div>
  </section>
</template>

<style scoped>
.track-page {
  width: min(920px, calc(100% - 40px));
  margin: 0 auto;
}

.track-shell {
  text-align: center;
}

.track-shell .lead {
  max-width: 36rem;
  margin-left: auto;
  margin-right: auto;
}

.track-form {
  margin: 1.5rem auto 0;
  padding: 1.35rem 1.4rem 1.4rem;
  border-radius: 18px;
  background: #fff;
  border: 1.5px solid rgba(6, 43, 79, 0.14);
  box-shadow: 0 14px 32px rgba(6, 43, 79, 0.06);
  text-align: left;
}

.track-fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-bottom: 1rem;
}

.track-field label {
  display: block;
  margin-bottom: 6px;
  font-weight: 700;
  font-size: 0.88rem;
  color: var(--navy, #062b4f);
}

.track-field input {
  width: 100%;
}

.track-form > button {
  width: 100%;
}

.track-journey {
  margin-top: 1.75rem;
  padding: 1.35rem 1.25rem 1.5rem;
  border-radius: 18px;
  background: rgba(243, 249, 252, 0.9);
  border: 1px solid rgba(0, 165, 232, 0.14);
  text-align: left;
}

.track-journey h3 {
  margin: 0 0 1rem;
  text-align: center;
  color: var(--navy, #062b4f);
}

.track-result-meta {
  margin-bottom: 1.1rem;
  text-align: center;
}

.track-bag {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--navy, #062b4f);
}

.track-status {
  margin: 0.35rem 0 0;
  font-weight: 700;
  color: var(--sky-deep, #008fc7);
}

.track-status span {
  color: var(--muted, #3d5368);
  font-weight: 600;
}

.track-steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0;
}

.track-steps li {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.85rem;
  align-items: center;
  padding: 0.7rem 0.35rem;
}

.track-steps li:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 1.05rem;
  top: 2.35rem;
  bottom: -0.15rem;
  width: 0;
  border-left: 2px dotted rgba(6, 43, 79, 0.22);
}

.track-steps.live li.done:not(:last-child)::before,
.track-steps.live li.current:not(:last-child)::before {
  border-left-style: solid;
  border-left-color: rgba(0, 165, 232, 0.55);
}

.track-step-n {
  display: inline-grid;
  place-items: center;
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 50%;
  background: #e8eef3;
  color: #6b7c8c;
  font-weight: 800;
  font-size: 0.85rem;
  z-index: 1;
}

.track-steps li.preview .track-step-n {
  background: #e8eef3;
  color: #6b7c8c;
}

.track-steps li.done .track-step-n {
  background: var(--sky, #00a5e8);
  color: #fff;
}

.track-steps li.current .track-step-n {
  background: var(--navy, #062b4f);
  color: #fff;
  box-shadow: 0 0 0 4px rgba(0, 165, 232, 0.2);
}

.track-step-label {
  font-weight: 700;
  color: var(--navy, #062b4f);
}

.track-steps li.preview .track-step-label {
  color: #6b7c8c;
  font-weight: 600;
}

.track-pickup {
  margin-top: 1.1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(6, 43, 79, 0.1);
  text-align: center;
}

.track-pickup h4 {
  margin: 0 0 0.35rem;
}

.track-support {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  justify-content: center;
  margin-top: 1.5rem;
}

@media (max-width: 700px) {
  .track-fields {
    grid-template-columns: 1fr;
  }
}
</style>
