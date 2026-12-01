<script setup>
import JourneySplit from '../components/JourneySplit.vue'

defineProps({
  t: { type: Object, required: true }
})
const emit = defineEmits(['navigate'])
</script>

<template>
  <div class="page-enter">
    <JourneySplit :t="t" />

    <section class="section narrow how-section">
      <h2>{{ t.how.title }}</h2>
      <p class="lead">{{ t.how.lead }}</p>
      <ol class="steps">
        <li v-for="(step, index) in t.how.steps" :key="step.title">
          <span class="step-index">{{ index + 1 }}</span>
          <div>
            <h3>{{ step.title }}</h3>
            <p class="muted">{{ step.body }}</p>
          </div>
        </li>
      </ol>
      <div class="actions" style="margin-top: 1.25rem">
        <button class="ghost" type="button" @click="emit('navigate', 'guide')">{{ t.how.guideCta }}</button>
        <button type="button" @click="emit('navigate', 'book')">{{ t.nav.book }}</button>
      </div>
    </section>
  </div>
</template>
