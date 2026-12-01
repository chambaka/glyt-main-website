<script setup>
import { ref } from 'vue'
import { useSession } from '../composables/useSession'

const props = defineProps({
  t: { type: Object, required: true }
})

const emit = defineEmits(['navigate'])

const { signedIn, tickets, createTicket, loadTickets } = useSession()
const ticketForm = ref({ subject: '', body: '' })
const localError = ref('')
const sent = ref(false)
const busy = ref(false)

async function submitTicket() {
  localError.value = ''
  sent.value = false
  busy.value = true
  try {
    await createTicket({ ...ticketForm.value })
    ticketForm.value = { subject: '', body: '' }
    sent.value = true
  } catch (err) {
    localError.value = err.message || props.t.common.error
  } finally {
    busy.value = false
  }
}

async function refresh() {
  try {
    await loadTickets()
  } catch (err) {
    localError.value = err.message || props.t.common.error
  }
}

if (signedIn.value) {
  refresh()
}
</script>

<template>
  <section class="section support-page page-enter">
    <h2>{{ t.support.title }}</h2>
    <p class="lead">{{ t.support.lead }}</p>
    <p v-if="localError" class="err">{{ localError }}</p>

    <template v-if="!signedIn">
      <div class="support-gate">
        <h3>{{ t.support.needAccountTitle }}</h3>
        <p class="muted">{{ t.support.needAccount }}</p>
        <button type="button" class="auth-submit" @click="emit('navigate', 'account')">
          {{ t.support.signInCta }}
        </button>
      </div>
    </template>

    <template v-else>
      <div class="support-layout">
        <form class="support-compose" @submit.prevent="submitTicket">
          <h3>{{ t.support.openTicket }}</h3>
          <p class="muted">{{ t.support.composeLead }}</p>
          <label>{{ t.contact.subject }}</label>
          <input v-model="ticketForm.subject" required />
          <label>{{ t.contact.message }}</label>
          <textarea v-model="ticketForm.body" rows="5" required />
          <button class="auth-submit" type="submit" :disabled="busy">
            {{ busy ? t.support.sending : t.support.openTicket }}
          </button>
          <p v-if="sent" class="ok">{{ t.support.sent }}</p>
        </form>

        <div class="support-inbox">
          <div class="support-inbox-head">
            <h3>{{ t.support.yourTickets }}</h3>
            <span v-if="tickets.length" class="support-count">{{ tickets.length }}</span>
          </div>
          <p v-if="!tickets.length" class="muted support-empty">{{ t.support.noTickets }}</p>
          <article v-for="ticket in tickets" :key="ticket.id" class="support-ticket">
            <header class="support-ticket-top">
              <h4>{{ ticket.subject }}</h4>
              <span class="booking-status" :data-status="String(ticket.status || '').toLowerCase()">
                {{ ticket.status }}
              </span>
            </header>
            <p class="support-ticket-body">{{ ticket.body }}</p>
          </article>
        </div>
      </div>
    </template>
  </section>
</template>
