<script setup>
import { ref } from 'vue'
import { notify } from '../dialog'

const props = defineProps({
  t: { type: Object, required: true }
})
const emit = defineEmits(['navigate'])

const showForm = ref(false)
const busy = ref(false)
const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

async function submitContact() {
  const email = (form.value.email || '').trim()
  const subject = (form.value.subject || '').trim()
  const message = (form.value.message || '').trim()
  if (!form.value.name.trim() || !email || !subject || !message) {
    await notify.warn('Please fill in all required fields.', { title: 'Check your details' })
    return
  }
  busy.value = true
  try {
    const to = props.t.contact?.email || 'hello@golyt.example'
    const body = encodeURIComponent(
      [`Name: ${form.value.name.trim()}`, `Email: ${email}`, '', message].join('\n')
    )
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${body}`
    await notify.success(props.t.support.sent)
    form.value = { name: '', email: '', subject: '', message: '' }
    showForm.value = false
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="section support-v2 page-enter">
    <h2>{{ t.support.title }}</h2>
    <p class="lead">{{ t.support.lead }}</p>

    <div v-if="!showForm" class="support-routes">
      <article class="support-route">
        <div class="corner corner-tl" aria-hidden="true" />
        <div class="corner corner-br" aria-hidden="true" />
        <h3>{{ t.support.bookingTitle }}</h3>
        <p>{{ t.support.bookingBody }}</p>
        <button type="button" @click="showForm = true">{{ t.support.bookingCta }}</button>
      </article>

      <div class="support-divider" aria-hidden="true" />

      <article class="support-route">
        <div class="corner corner-tl" aria-hidden="true" />
        <div class="corner corner-br" aria-hidden="true" />
        <h3>{{ t.support.lostTitle }}</h3>
        <p>{{ t.support.lostBody }}</p>
        <button type="button" @click="emit('navigate', 'lost-and-found')">{{ t.support.lostCta }}</button>
        <p class="support-note">{{ t.support.lostNote }}</p>
      </article>
    </div>

    <form v-else class="support-public-form" novalidate @submit.prevent="submitContact">
      <h3>{{ t.support.formTitle }}</h3>
      <p class="muted">{{ t.support.formLead }}</p>
      <label>{{ t.support.name }}</label>
      <input v-model="form.name" required />
      <label>{{ t.support.email }}</label>
      <input v-model="form.email" type="email" required />
      <label>{{ t.support.subject }}</label>
      <input v-model="form.subject" required />
      <label>{{ t.support.message }}</label>
      <textarea v-model="form.message" rows="5" required />
      <div class="actions">
        <button type="submit" :disabled="busy">
          {{ busy ? t.support.sending : t.support.send }}
        </button>
        <button class="ghost" type="button" @click="showForm = false">{{ t.support.closeForm }}</button>
      </div>
    </form>

    <p v-if="t.whatsapp?.href" class="support-whatsapp-wrap">
      <a
        class="support-whatsapp"
        :href="t.whatsapp.href"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12.04 2C6.58 2 2.15 6.4 2.15 11.84c0 1.96.58 3.78 1.58 5.32L2 22l4.98-1.64a9.86 9.86 0 004.99 1.27h.01c5.46 0 9.89-4.4 9.89-9.84C21.87 6.4 17.5 2 12.04 2zm5.75 14.07c-.24.67-1.4 1.23-1.93 1.31-.5.07-1.12.1-1.81-.11-.42-.13-.95-.31-1.64-.61-2.88-1.24-4.76-4.13-4.9-4.32-.14-.19-1.14-1.51-1.14-2.88 0-1.37.72-2.04.97-2.32.25-.28.55-.35.73-.35h.53c.17 0 .4-.06.62.47.24.58.81 2 .88 2.14.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.37-.42.5-.14.14-.28.29-.12.56.16.28.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.28.36-.23.61-.14.25.1 1.58.75 1.85.88.27.14.45.2.52.31.07.1.07.6-.17 1.27z"
          />
        </svg>
        {{ t.support.whatsapp }}
      </a>
    </p>
  </section>
</template>

<style scoped>
.support-v2 {
  width: min(980px, calc(100% - 40px));
}

.support-routes {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 28px;
  align-items: stretch;
  margin-top: 2rem;
}

.support-route {
  position: relative;
  padding: 1.5rem 1.35rem 1.4rem;
  display: grid;
  gap: 0.85rem;
  align-content: start;
}

.support-route h3 {
  margin: 0;
  color: var(--navy, #062b4f);
}

.support-route p {
  margin: 0;
  color: var(--muted, #3d5368);
  line-height: 1.55;
}

.support-note {
  font-size: 0.88rem;
  color: var(--sky-deep, #008fc7) !important;
  font-weight: 600;
}

.corner {
  position: absolute;
  width: 28px;
  height: 28px;
  border-color: rgba(0, 165, 232, 0.55);
  border-style: solid;
  border-width: 0;
  pointer-events: none;
}

.corner-tl {
  top: 0;
  left: 0;
  border-top-width: 2px;
  border-left-width: 2px;
}

.corner-br {
  right: 0;
  bottom: 0;
  border-right-width: 2px;
  border-bottom-width: 2px;
}

.support-divider {
  width: 1px;
  background: linear-gradient(
    180deg,
    transparent,
    rgba(6, 43, 79, 0.18),
    transparent
  );
}

.support-public-form {
  margin-top: 1.5rem;
  padding: 1.4rem;
  border-radius: 18px;
  background: #fff;
  border: 1px solid rgba(6, 43, 79, 0.12);
  max-width: 560px;
}

.support-public-form label {
  display: block;
  margin: 12px 0 6px;
  font-weight: 700;
  font-size: 0.88rem;
}

.support-public-form input,
.support-public-form textarea {
  width: 100%;
}

.support-whatsapp-wrap {
  margin-top: 2rem;
  text-align: center;
}

.support-whatsapp {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #1fa855;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.support-whatsapp svg {
  width: 20px;
  height: 20px;
}

@media (max-width: 800px) {
  .support-routes {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .support-divider {
    width: 100%;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(6, 43, 79, 0.18),
      transparent
    );
  }
}
</style>
