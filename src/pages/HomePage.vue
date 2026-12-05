<script setup>
import JourneySplit from '../components/JourneySplit.vue'

defineProps({
  t: { type: Object, required: true }
})
const emit = defineEmits(['navigate'])

function goHash(path) {
  window.location.hash = path.startsWith('/') ? path : `/${path}`
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <section class="hero-bleed">
    <div class="hero-visual" aria-hidden="true">
      <svg class="hero-scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stop-color="#9fd4f0" />
            <stop offset="38%" stop-color="#c9e7f7" />
            <stop offset="68%" stop-color="#eaf5fb" />
            <stop offset="100%" stop-color="#f7fbfd" />
          </linearGradient>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4ec0ef" />
            <stop offset="40%" stop-color="#00a8e8" />
            <stop offset="100%" stop-color="#002050" />
          </linearGradient>
          <linearGradient id="ridge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#14365c" />
            <stop offset="55%" stop-color="#0a2748" />
            <stop offset="100%" stop-color="#002050" />
          </linearGradient>
          <radialGradient id="sunGlow" cx="78%" cy="28%" r="18%">
            <stop offset="0%" stop-color="#fff4c8" stop-opacity="0.95" />
            <stop offset="45%" stop-color="#ffe39a" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#ffe39a" stop-opacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#sky)" />
        <circle fill="url(#sunGlow)" cx="1120" cy="250" r="220" />
        <circle class="sun" cx="1120" cy="250" r="42" fill="#fff6d2" />
        <path d="M820 560 L900 390 L970 560 Z" fill="#f3f8fb" opacity="0.9" />
        <path d="M900 390 L938 485 L900 468 L862 485 Z" fill="#ffffff" />
        <path d="M0 560 C160 528 300 548 460 534 C640 518 760 548 930 530 C1100 512 1260 540 1440 520 L1440 620 L0 620 Z" fill="url(#ridge)" />
        <path d="M0 600 C240 640 480 580 720 620 C960 660 1200 610 1440 645 L1440 900 L0 900 Z" fill="url(#sea)" />
        <path class="wave wave-a" d="M0 690 C200 670 360 720 560 700 C760 680 940 730 1140 710 C1280 698 1360 715 1440 705" fill="none" stroke="#b9e6f8" stroke-width="2.5" opacity="0.4" />
        <path class="wave wave-b" d="M0 750 C180 735 340 775 520 755 C740 730 920 780 1120 760 C1280 746 1360 765 1440 755" fill="none" stroke="#dff3fb" stroke-width="2" opacity="0.28" />

        <!-- You fly (passenger) -->
        <g class="route route-you" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.7">
          <path d="M700 530 C860 500 1000 515 1160 500 C1260 490 1320 485 1380 492" />
        </g>
        <!-- Bags via airline (separate) -->
        <g class="route route-bags" fill="none" stroke="#00A8E8" stroke-width="2.5" stroke-dasharray="7 9" opacity="0.85">
          <path d="M700 560 C840 590 980 575 1140 585 C1260 592 1320 600 1380 595" />
        </g>

        <g class="pin pin-start" transform="translate(700 515)">
          <path d="M0-28c-12 0-22 9.5-22 21.5 0 15 17 29.5 20.5 32.5 1.2 1 3.3 1 4.5 0C6.5 23 24 8.5 24-6.5 24-18.5 12-28 0-28z" fill="#002050" />
          <circle cy="-8" r="7.5" fill="#00A8E8" />
        </g>
        <g class="pin pin-end" transform="translate(1380 470)">
          <path d="M0-28c-12 0-22 9.5-22 21.5 0 15 17 29.5 20.5 32.5 1.2 1 3.3 1 4.5 0C6.5 23 24 8.5 24-6.5 24-18.5 12-28 0-28z" fill="#002050" />
          <circle cy="-8" r="7.5" fill="#00A8E8" />
        </g>
        <g class="bag-marker" transform="translate(1040 575)">
          <rect x="-10" y="-8" width="20" height="16" rx="3" fill="#002050" />
          <rect x="-5" y="-12" width="10" height="5" rx="1.5" fill="#00A8E8" />
        </g>
      </svg>
      <div class="hero-veil" />
    </div>

    <div class="hero-content">
      <img class="hero-logo reveal" src="/golyt-logo.png" :alt="t.brand" width="280" height="120" />
      <h1 class="reveal delay-1">{{ t.hero.headline }}</h1>
      <p class="hero-support reveal delay-2">{{ t.hero.support }}</p>
      <div class="actions reveal delay-3">
        <button type="button" @click="emit('navigate', 'book')">{{ t.hero.ctaBook }}</button>
        <button class="ghost" type="button" @click="emit('navigate', 'track')">{{ t.hero.ctaTrack }}</button>
        <button class="ghost" type="button" @click="emit('navigate', 'guide')">{{ t.hero.ctaGuide }}</button>
      </div>

      <div class="channel-select reveal delay-3">
        <p class="channel-select-title">{{ t.hero.channels.title }}</p>
        <div class="channel-options">
          <button type="button" class="channel-option" @click="goHash('/book')">
            <strong>{{ t.hero.channels.individual.title }}</strong>
            <span>{{ t.hero.channels.individual.body }}</span>
          </button>
          <button type="button" class="channel-option" @click="emit('navigate', 'partner')">
            <strong>{{ t.hero.channels.businessPartner.title }}</strong>
            <span>{{ t.hero.channels.businessPartner.body }}</span>
          </button>
          <button type="button" class="channel-option" @click="goHash('/book?channel=walk-in')">
            <strong>{{ t.hero.channels.walkIn.title }}</strong>
            <span>{{ t.hero.channels.walkIn.body }}</span>
          </button>
        </div>
      </div>
    </div>
  </section>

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
    </div>
  </section>
</template>

<style scoped>
.channel-select {
  margin-top: 1.75rem;
  max-width: 40rem;
}
.channel-select-title {
  margin: 0 0 0.75rem;
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #3d5368;
}
.channel-options {
  display: grid;
  gap: 0.65rem;
}
.channel-option {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.2rem;
  width: 100%;
  text-align: left;
  padding: 0.85rem 1rem;
  border: 1px solid rgba(0, 32, 80, 0.14);
  border-radius: 12px;
  background: color-mix(in srgb, #fff 88%, transparent);
  color: inherit;
  cursor: pointer;
  box-shadow: none;
}
.channel-option strong {
  font-size: 1rem;
  color: var(--navy, #002050);
}
.channel-option span {
  font-size: 0.92rem;
  line-height: 1.4;
  color: #3d5368;
}
.channel-option:hover {
  border-color: rgba(0, 168, 232, 0.45);
  background: #fff;
}
@media (min-width: 720px) {
  .channel-options {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
