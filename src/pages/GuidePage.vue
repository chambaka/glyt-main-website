<script setup>
defineProps({
  t: { type: Object, required: true }
})
const emit = defineEmits(['navigate'])

function jump(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section class="section narrow guide-page page-enter">
    <p class="guide-kicker">{{ t.guide.kicker }}</p>
    <h2>{{ t.guide.title }}</h2>
    <p class="lead">{{ t.guide.lead }}</p>

    <div class="guide-actions">
      <button type="button" class="auth-submit" @click="emit('navigate', 'book')">
        {{ t.guide.ctaBook }}
      </button>
      <button type="button" class="auth-submit secondary" @click="emit('navigate', 'track')">
        {{ t.guide.ctaTrack }}
      </button>
    </div>

    <nav class="guide-toc" :aria-label="t.guide.tocLabel">
      <button
        v-for="item in t.guide.toc"
        :key="item.id"
        type="button"
        class="guide-toc-link"
        @click="jump(item.id)"
      >
        <span class="guide-toc-num">{{ item.n }}</span>
        {{ item.label }}
      </button>
    </nav>

    <ol class="guide-flow" aria-label="Overview">
      <li v-for="step in t.guide.flow" :key="step.title">
        <strong>{{ step.title }}</strong>
        <span>{{ step.body }}</span>
      </li>
    </ol>

    <article
      v-for="block in t.guide.sections"
      :id="block.id"
      :key="block.id"
      class="guide-block"
    >
      <h3>{{ block.title }}</h3>
      <p class="muted">{{ block.lead }}</p>
      <ol v-if="block.steps?.length">
        <li v-for="(step, i) in block.steps" :key="i">{{ step }}</li>
      </ol>
      <ul v-if="block.bullets?.length">
        <li v-for="(item, i) in block.bullets" :key="i">{{ item }}</li>
      </ul>
      <p v-if="block.note" class="guide-note">{{ block.note }}</p>
    </article>

    <article id="track-timeline" class="guide-block">
      <h3>{{ t.guide.timelineTitle }}</h3>
      <p class="muted">{{ t.guide.timelineLead }}</p>
      <ol class="guide-timeline">
        <li v-for="(row, i) in t.guide.timeline" :key="i">
          <strong>{{ row.label }}</strong>
          <span class="muted">{{ row.hint }}</span>
        </li>
      </ol>
    </article>

    <div class="guide-foot">
      <p>{{ t.guide.foot }}</p>
      <div class="guide-actions">
        <button type="button" class="auth-submit" @click="emit('navigate', 'book')">
          {{ t.guide.ctaBook }}
        </button>
        <button type="button" class="auth-submit secondary" @click="emit('navigate', 'faq')">
          {{ t.guide.ctaFaq }}
        </button>
      </div>
    </div>
  </section>
</template>
