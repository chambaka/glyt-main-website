<script setup>
import { ref } from 'vue'
import { useSession } from '../composables/useSession'
import { notify } from '../dialog'

const props = defineProps({
  t: { type: Object, required: true },
  signedIn: { type: Boolean, default: false }
})

const emit = defineEmits(['navigate'])

const { createTicket } = useSession()
const subject = ref('')
const body = ref('')

async function send() {
  if (!subject.value.trim() || !body.value.trim()) {
    await notify.warn('Please fill in all required fields.', { title: 'Check your details' })
    return
  }
  if (!props.signedIn) {
    window.location.href = `mailto:${props.t.contact.email}?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(body.value)}`
    await notify.success(props.t.contact.sent)
    return
  }
  try {
    await createTicket({ subject: subject.value.trim(), body: body.value.trim() })
    subject.value = ''
    body.value = ''
    await notify.success(props.t.contact.sent)
  } catch (err) {
    await notify.error(err.message || props.t.common.error)
  }
}
</script>

<template>
  <section class="section page-enter">
    <h2>{{ t.contact.title }}</h2>
    <p class="lead">{{ t.contact.lead }}</p>

    <p class="muted">
      <button type="button" class="ghost" @click="emit('navigate', 'lost-and-found')">
        {{ t.nav.lostAndFound }}
      </button>
    </p>

    <div class="split">
      <div class="info-card">
        <h3>{{ t.contact.desk }}</h3>
        <p class="muted">{{ t.contact.place }}</p>
        <p class="muted">{{ t.contact.hours }}</p>
        <p><a :href="`tel:${t.contact.phone}`">{{ t.contact.phone }}</a></p>
        <p><a :href="`mailto:${t.contact.email}`">{{ t.contact.email }}</a></p>
      </div>

      <form class="panel" novalidate @submit.prevent="send">
        <h3>{{ t.contact.formTitle }}</h3>
        <p class="muted">{{ signedIn ? t.contact.signedInNote : t.contact.guestNote }}</p>
        <label>{{ t.contact.subject }}</label>
        <input v-model="subject" required />
        <label>{{ t.contact.message }}</label>
        <textarea v-model="body" rows="4" required />
        <button type="submit">{{ t.contact.send }}</button>
      </form>
    </div>
  </section>
</template>
