<script setup>
import { ref } from 'vue'
import JourneySplit from '../components/JourneySplit.vue'

defineProps({
  t: { type: Object, required: true }
})
const emit = defineEmits(['navigate'])

const homeTrackCode = ref('')

function goHash(path) {
  window.location.hash = path.startsWith('/') ? path : `/${path}`
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function trackFromHome() {
  const code = homeTrackCode.value.trim()
  if (code) {
    goHash(`/track?code=${encodeURIComponent(code)}`)
  } else {
    emit('navigate', 'track')
  }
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
            <stop offset="40%" stop-color="#00a5e8" />
            <stop offset="100%" stop-color="#062b4f" />
          </linearGradient>
          <linearGradient id="ridge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#14365c" />
            <stop offset="55%" stop-color="#0a2748" />
            <stop offset="100%" stop-color="#062b4f" />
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

        <g class="route route-you" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.7">
          <path d="M700 530 C860 500 1000 515 1160 500 C1260 490 1320 485 1380 492" />
        </g>
        <g class="route route-bags" fill="none" stroke="#00a5e8" stroke-width="2.5" stroke-dasharray="7 9" opacity="0.85">
          <path d="M700 560 C840 590 980 575 1140 585 C1260 592 1320 600 1380 595" />
        </g>

        <g class="pin pin-start" transform="translate(700 515)">
          <path d="M0-28c-12 0-22 9.5-22 21.5 0 15 17 29.5 20.5 32.5 1.2 1 3.3 1 4.5 0C6.5 23 24 8.5 24-6.5 24-18.5 12-28 0-28z" fill="#062b4f" />
          <circle cy="-8" r="7.5" fill="#00a5e8" />
        </g>
        <g class="pin pin-end" transform="translate(1380 470)">
          <path d="M0-28c-12 0-22 9.5-22 21.5 0 15 17 29.5 20.5 32.5 1.2 1 3.3 1 4.5 0C6.5 23 24 8.5 24-6.5 24-18.5 12-28 0-28z" fill="#062b4f" />
          <circle cy="-8" r="7.5" fill="#00a5e8" />
        </g>
        <g class="bag-marker" transform="translate(1040 575)">
          <rect x="-10" y="-8" width="20" height="16" rx="3" fill="#062b4f" />
          <rect x="-5" y="-12" width="10" height="5" rx="1.5" fill="#00a5e8" />
        </g>
      </svg>
      <div class="hero-veil" />
    </div>

    <div class="hero-content">
      <img class="hero-logo reveal" src="/golyt-logo.png" :alt="t.brand" width="280" height="120" />
      <h1 class="reveal delay-1">{{ t.hero.headline }}</h1>
      <p class="hero-support reveal delay-2">{{ t.hero.support }}</p>
      <p v-if="t.hero.priceLine" class="hero-price reveal delay-2">{{ t.hero.priceLine }}</p>
      <div class="actions reveal delay-3">
        <button type="button" @click="emit('navigate', 'book')">{{ t.hero.ctaBook }}</button>
        <button class="ghost" type="button" @click="emit('navigate', 'track')">{{ t.hero.ctaTrack }}</button>
        <button class="ghost" type="button" @click="emit('navigate', 'guide')">{{ t.hero.ctaGuide }}</button>
      </div>

      <ul v-if="t.hero.trust" class="trust-strip reveal delay-3" aria-label="Trust">
        <li>{{ t.hero.trust.secure }}</li>
        <li>{{ t.hero.trust.tracking }}</li>
        <li>{{ t.hero.trust.hotel }}</li>
      </ul>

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

  <section v-if="t.homePricing" class="section narrow home-pricing">
    <h2>{{ t.homePricing.title }}</h2>
    <div class="home-price-block">
      <p class="home-price-amount">{{ t.homePricing.amount }}</p>
      <p class="home-price-per">{{ t.homePricing.per }}</p>
      <p class="muted">{{ t.homePricing.allowance }}</p>
      <p class="muted">{{ t.homePricing.excess }}</p>
      <div class="actions" style="margin-top: 1rem">
        <button type="button" @click="emit('navigate', 'book')">{{ t.homePricing.cta }}</button>
        <button class="ghost" type="button" @click="emit('navigate', 'pricing')">{{ t.nav.pricing }}</button>
      </div>
    </div>
  </section>

  <section v-if="t.homeTrack" class="section narrow home-track">
    <h2>{{ t.homeTrack.title }}</h2>
    <p class="lead">{{ t.homeTrack.lead }}</p>
    <form class="home-track-form" @submit.prevent="trackFromHome">
      <label class="sr-only" for="home-track-code">{{ t.track.code }}</label>
      <input
        id="home-track-code"
        v-model="homeTrackCode"
        :placeholder="t.homeTrack.placeholder"
        autocomplete="off"
      />
      <button type="submit">{{ t.homeTrack.cta }}</button>
    </form>
    <p class="muted tiny">
      <button class="linkish" type="button" @click="emit('navigate', 'track')">{{ t.homeTrack.tokenHint }}</button>
    </p>
  </section>
</template>

<style scoped>
.hero-price {
  margin: 0.35rem 0 0;
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--navy, #062b4f);
}
.trust-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
  list-style: none;
  margin: 1.1rem 0 0;
  padding: 0;
  max-width: 36rem;
}
.trust-strip li {
  position: relative;
  padding-left: 1.1rem;
  font-size: 0.88rem;
  font-weight: 600;
  color: #3d5368;
}
.trust-strip li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.45em;
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background: var(--sky, #00a5e8);
}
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
  border: 1px solid rgba(6, 43, 79, 0.14);
  border-radius: 12px;
  background: color-mix(in srgb, #fff 88%, transparent);
  color: inherit;
  cursor: pointer;
  box-shadow: none;
}
.channel-option strong {
  font-size: 1rem;
  color: var(--navy, #062b4f);
}
.channel-option span {
  font-size: 0.92rem;
  line-height: 1.4;
  color: #3d5368;
}
.channel-option:hover {
  border-color: rgba(0, 165, 232, 0.45);
  background: #fff;
}
.home-price-block {
  text-align: center;
  padding: 1.5rem 1rem;
}
.home-price-amount {
  margin: 0;
  font-size: 3rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--navy, #062b4f);
}
.home-price-per {
  margin: 0.15rem 0 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 0.85rem;
  color: var(--sky-deep, #008fc9);
}
.home-track-form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  max-width: 28rem;
}
.home-track-form input {
  flex: 1 1 12rem;
}
.linkish {
  background: none;
  border: 0;
  padding: 0;
  color: var(--sky-deep);
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
}
@media (min-width: 720px) {
  .channel-options {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
