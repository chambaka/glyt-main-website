<script setup>
defineProps({
  t: { type: Object, required: true },
  pricing: { type: Object, default: null },
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' }
})
</script>

<template>
  <section class="section page-enter">
    <h2>{{ t.services.title }}</h2>
    <p class="lead">{{ t.services.lead }}</p>
    <p v-if="error" class="err">{{ error }}</p>
    <p v-if="loading" class="muted">{{ t.services.loading }}</p>
    <p v-else-if="!pricing" class="muted">{{ t.services.empty }}</p>
    <div v-else class="service-list">
      <article class="service-row">
        <div>
          <h3>{{ pricing.productName }}</h3>
          <p class="muted">{{ pricing.description }}</p>
        </div>
        <div class="price-block">
          <p v-if="pricing.amountMinor" class="price">
            {{ pricing.currency }} {{ (pricing.amountMinor / 100).toLocaleString() }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
