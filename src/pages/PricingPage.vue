<script setup>
defineProps({
  t: { type: Object, required: true },
  pricing: { type: Object, default: null },
  error: { type: String, default: '' }
})
const emit = defineEmits(['navigate'])
</script>

<template>
  <section class="section page-enter">
    <h2>{{ t.pricing.title }}</h2>
    <p class="lead">{{ t.pricing.lead }}</p>
    <p v-if="error" class="err">{{ error }}</p>
    <p v-else-if="!pricing" class="muted">{{ t.pricing.empty }}</p>
    <div v-else class="service-list">
      <article class="service-row">
        <div>
          <h3>{{ pricing.productName }}</h3>
          <p class="muted">{{ pricing.productCode }}</p>
        </div>
        <div class="price-block">
          <p v-if="pricing.amountMinor" class="price">
            {{ pricing.currency }} {{ (pricing.amountMinor / 100).toLocaleString() }}
          </p>
          <p class="muted">{{ t.pricing.per }}</p>
        </div>
      </article>
    </div>
    <p class="muted">{{ t.pricing.note }}</p>
    <div class="actions solid">
      <button type="button" @click="emit('navigate', 'book')">{{ t.nav.book }}</button>
    </div>
  </section>
</template>
