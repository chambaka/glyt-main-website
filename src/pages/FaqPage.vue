<script setup>
import { ref } from 'vue'

defineProps({
  t: { type: Object, required: true }
})
const emit = defineEmits(['navigate'])

const openKey = ref('')

function toggle(key) {
  openKey.value = openKey.value === key ? '' : key
}
</script>

<template>
  <section class="section faq-page page-enter">
    <h2>{{ t.faq.title }}</h2>
    <p class="lead">{{ t.faq.lead }}</p>
    <p class="muted faq-guide-link">
      <button type="button" class="text-link" @click="emit('navigate', 'guide')">
        {{ t.how.guideCta }}
      </button>
    </p>

    <div v-for="section in t.faq.sections" :id="section.id" :key="section.id" class="faq-section">
      <h3>{{ section.title }}</h3>
      <div class="faq-list">
        <div
          v-for="(item, index) in section.items"
          :key="item.q"
          class="faq-row"
          :class="{ open: openKey === `${section.id}-${index}` }"
        >
          <button
            type="button"
            class="faq-q"
            :aria-expanded="openKey === `${section.id}-${index}`"
            @click="toggle(`${section.id}-${index}`)"
          >
            <span>{{ item.q }}</span>
            <span class="faq-toggle" aria-hidden="true">
              {{ openKey === `${section.id}-${index}` ? '−' : '+' }}
            </span>
          </button>
          <div v-show="openKey === `${section.id}-${index}`" class="faq-a">
            <p>{{ item.a }}</p>
          </div>
        </div>
      </div>
    </div>

    <p class="muted faq-lf-link">
      <button type="button" class="text-link" @click="emit('navigate', 'lost-and-found')">
        {{ t.nav.lostAndFound }}
      </button>
    </p>
  </section>
</template>

<style scoped>
.faq-page {
  width: min(820px, calc(100% - 40px));
}

.faq-guide-link,
.faq-lf-link {
  margin: 0 0 1.25rem;
}

.faq-section {
  margin-bottom: 2rem;
}

.faq-section h3 {
  margin: 0 0 0.85rem;
  color: var(--navy, #062b4f);
  font-size: 1.15rem;
}

.faq-list {
  display: grid;
  gap: 10px;
}

.faq-row {
  border: 1px solid rgba(6, 43, 79, 0.16);
  border-radius: 14px;
  background: #fff;
  overflow: hidden;
}

.faq-q {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border: 0;
  background: transparent;
  color: var(--navy, #062b4f);
  font-weight: 700;
  font-size: 0.98rem;
  text-align: left;
  cursor: pointer;
}

.faq-toggle {
  flex-shrink: 0;
  width: 1.6rem;
  height: 1.6rem;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: rgba(0, 165, 232, 0.12);
  color: var(--sky-deep, #008fc7);
  font-size: 1.1rem;
  font-weight: 800;
}

.faq-a {
  padding: 0 16px 14px;
}

.faq-a p {
  margin: 0;
  color: var(--muted, #3d5368);
  line-height: 1.55;
}
</style>
