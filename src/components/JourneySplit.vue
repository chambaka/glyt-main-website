<script setup>
defineProps({
  t: { type: Object, required: true }
})
</script>

<template>
  <section class="journey-split" aria-labelledby="journey-title">
    <h2 id="journey-title">{{ t.journey.title }}</h2>
    <p class="lead">{{ t.journey.lead }}</p>

    <div class="journey-lanes">
      <article class="journey-lane journey-lane--you">
        <div class="journey-media">
          <img src="/images/card-safari.jpg" alt="" width="600" height="400" loading="lazy" />
        </div>
        <p class="journey-kicker">{{ t.journey.youKicker }}</p>
        <h3>{{ t.journey.youTitle }}</h3>
        <p>{{ t.journey.youBody }}</p>
        <p class="journey-path">{{ t.journey.youPath }}</p>
      </article>

      <div class="journey-divider" aria-hidden="true">
        <span class="journey-divider-line" />
        <span class="journey-divider-mark">{{ t.journey.vs }}</span>
        <span class="journey-divider-line" />
      </div>

      <article class="journey-lane journey-lane--bags">
        <div class="journey-media">
          <img src="/images/card-zanzibar.jpg" alt="" width="600" height="400" loading="lazy" />
        </div>
        <p class="journey-kicker">{{ t.journey.bagsKicker }}</p>
        <h3>{{ t.journey.bagsTitle }}</h3>
        <p>{{ t.journey.bagsBody }}</p>
        <p class="journey-path">{{ t.journey.bagsPath }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.journey-media {
  margin: 0 0 0.85rem;
  border-radius: 12px;
  overflow: hidden;
  aspect-ratio: 3 / 2;
  background: var(--mist, #e8f4fa);
}
.journey-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>
