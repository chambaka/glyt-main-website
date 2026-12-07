<script setup>
defineProps({
  t: { type: Object, required: true }
})
const emit = defineEmits(['navigate'])
</script>

<template>
  <section class="section narrow page-enter">
    <h2>{{ t.faq.title }}</h2>
    <p class="lead muted" style="margin-bottom: 1rem">
      <button type="button" class="text-link" @click="emit('navigate', 'guide')">
        {{ t.how.guideCta }}
      </button>
    </p>
    <details v-for="item in t.faq.items" :key="item.q" class="faq-item">
      <summary>{{ item.q }}</summary>
      <p class="muted">{{ item.a }}</p>
    </details>
    <p class="lead muted" style="margin-top: 1.25rem">
      <button type="button" class="text-link" @click="emit('navigate', 'lost-and-found')">
        {{ t.nav.lostAndFound }}
      </button>
    </p>
  </section>
</template>
