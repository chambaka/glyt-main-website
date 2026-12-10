<script setup>
defineProps({
  t: { type: Object, required: true }
})
const emit = defineEmits(['navigate'])
</script>

<template>
  <div class="page-enter">
    <section class="section how-page">
      <p class="section-kicker">{{ t.how.kicker }}</p>
      <h2>{{ t.how.title }}</h2>
      <p class="lead">{{ t.how.lead }}</p>

      <ol class="how-v2-steps">
        <li v-for="(step, index) in t.how.steps" :key="step.title">
          <span class="how-v2-n">{{ index + 1 }}</span>
          <div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.body }}</p>
          </div>
        </li>
      </ol>

      <ol v-if="t.how.statuses?.length" class="how-status-strip" aria-label="Tracking statuses">
        <li v-for="(label, index) in t.how.statuses" :key="label">
          <span>{{ index + 1 }}</span>
          {{ label }}
        </li>
      </ol>

      <div class="actions" style="margin-top: 1.5rem">
        <button class="ghost" type="button" @click="emit('navigate', 'guide')">{{ t.how.guideCta }}</button>
        <button type="button" @click="emit('navigate', 'book')">{{ t.nav.book }}</button>
        <button class="ghost" type="button" @click="emit('navigate', 'track')">{{ t.hero.ctaTrack }}</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.how-page {
  width: min(820px, calc(100% - 40px));
}

.section-kicker {
  margin: 0 0 8px;
  color: var(--sky-deep, #008fc7);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.how-v2-steps {
  list-style: none;
  margin: 1.4rem 0 1.5rem;
  padding: 0;
  display: grid;
  gap: 1rem;
}

.how-v2-steps li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.85rem;
  align-items: start;
}

.how-v2-n {
  display: inline-grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: var(--sky, #00a5e8);
  color: #fff;
  font-weight: 800;
  font-size: 0.85rem;
}

.how-v2-steps h3 {
  margin: 0 0 0.2rem;
  font-size: 1.05rem;
}

.how-v2-steps p {
  margin: 0;
  color: var(--muted, #3d5368);
  line-height: 1.5;
}

.how-status-strip {
  list-style: none;
  margin: 0;
  padding: 12px 10px;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
  border-radius: 14px;
  background: rgba(232, 244, 250, 0.85);
  border: 1px solid rgba(0, 165, 232, 0.16);
}

.how-status-strip li {
  display: grid;
  gap: 6px;
  justify-items: center;
  text-align: center;
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--navy, #062b4f);
  line-height: 1.25;
}

.how-status-strip span {
  display: inline-grid;
  place-items: center;
  width: 1.45rem;
  height: 1.45rem;
  border-radius: 50%;
  background: #fff;
  border: 1.5px solid rgba(0, 165, 232, 0.35);
  font-size: 0.72rem;
}

@media (max-width: 700px) {
  .how-status-strip {
    grid-template-columns: 1fr;
  }

  .how-status-strip li {
    grid-template-columns: auto 1fr;
    justify-items: start;
    text-align: left;
    align-items: center;
    font-size: 0.82rem;
  }
}
</style>
