<script setup>
import { ref } from 'vue'
import { useSession } from '../composables/useSession'
import { notify } from '../dialog'

const props = defineProps({
  t: { type: Object, required: true }
})

const emit = defineEmits(['navigate'])

const { signedIn, tickets, createTicket, loadTickets } = useSession()
const ticketForm = ref({ subject: '', body: '' })
const busy = ref(false)

async function submitTicket() {
  busy.value = true
  try {
    await createTicket({ ...ticketForm.value })
    ticketForm.value = { subject: '', body: '' }
    await notify.success(props.t.support.sent)
  } catch (err) {
    await notify.error(err.message || props.t.common.error)
  } finally {
    busy.value = false
  }
}

async function refresh() {
  try {
    await loadTickets()
  } catch (err) {
    await notify.error(err.message || props.t.common.error)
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
    <p class="muted">
      <button type="button" class="ghost" @click="emit('navigate', 'lost-and-found')">
        {{ t.nav.lostAndFound }}
      </button>
    </p>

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
