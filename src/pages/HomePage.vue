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
  <section class="hero-bleed hero-photo">
    <div class="hero-visual" aria-hidden="true">
      <img
        class="hero-photo-img"
        src="/images/hero-safari.jpg"
        alt=""
        width="1920"
        height="1280"
      />
      <div class="hero-veil" />
    </div>

    <div class="hero-content">
      <p class="hero-kicker reveal">{{ t.tagline }}</p>
      <h1 class="reveal delay-1">{{ t.hero.headline }}</h1>
      <p class="hero-support reveal delay-2">{{ t.hero.support }}</p>
      <p v-if="t.hero.priceLine" class="hero-price reveal delay-2">{{ t.hero.priceLine }}</p>
      <div class="actions reveal delay-3">
        <button type="button" @click="emit('navigate', 'book')">{{ t.hero.ctaBook }}</button>
        <button class="ghost" type="button" @click="emit('navigate', 'track')">{{ t.hero.ctaTrack }}</button>
        <button
          class="ghost hero-lost-found"
          type="button"
          :title="t.hero.ctaLostAndFound || t.nav.lostAndFound"
          :aria-label="t.hero.ctaLostAndFound || t.nav.lostAndFound"
          @click="emit('navigate', 'lost-and-found')"
        >
          <svg class="hero-lost-found-ico" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M9.5 3a5.5 5.5 0 014.37 8.84l4.15 4.14-1.42 1.42-4.14-4.15A5.5 5.5 0 119.5 3zm0 2a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM4 15.25h6.2a5.55 5.55 0 002.05 1.75H5.5A1.5 1.5 0 014 15.5v-.25zm1.5 0V19h5.1a5.6 5.6 0 01-.35-1.75H5.5z"
            />
          </svg>
          <span class="hero-lost-found-label">{{ t.hero.ctaLostAndFoundShort || t.nav.lostAndFound }}</span>
        </button>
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
          <button type="button" class="channel-option channel-option--partner" @click="emit('navigate', 'partner')">
            <strong>{{ t.hero.channels.businessPartner.title }}</strong>
            <span>{{ t.hero.channels.businessPartner.body }}</span>
            <span v-if="t.hero.channels.businessPartner.cta" class="channel-cta">{{ t.hero.channels.businessPartner.cta }}</span>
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
      <p class="home-price-note">{{ t.homePricing.note || `${t.homePricing.allowance} · ${t.homePricing.excess}` }}</p>
      <ul class="home-price-facts">
        <li>{{ t.homePricing.allowance }}</li>
        <li>{{ t.homePricing.excess }}</li>
      </ul>
      <ul v-if="t.homePricing.includes?.length" class="home-price-includes">
        <li v-for="item in t.homePricing.includes" :key="item">{{ item }}</li>
      </ul>
      <div class="actions" style="margin-top: 1rem">
        <button type="button" @click="emit('navigate', 'book')">{{ t.homePricing.cta }}</button>
        <button class="ghost" type="button" @click="emit('navigate', 'pricing')">{{ t.nav.pricing }}</button>
      </div>
    </div>
  </section>

  <section v-if="t.homeTrack" class="section narrow home-track">
    <h2>{{ t.homeTrack.title }}</h2>
    <p class="lead">{{ t.homeTrack.lead }}</p>
    <ol v-if="t.track.milestones?.length" class="home-milestones">
      <li v-for="(label, index) in t.track.milestones" :key="label">
        <span>{{ index + 1 }}</span>{{ label }}
      </li>
    </ol>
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

  <section v-if="t.homePartners" class="section home-partners">
    <p class="partner-kicker">{{ t.homePartners.kicker }}</p>
    <h2>{{ t.homePartners.title }}</h2>
    <p class="lead">{{ t.homePartners.lead }}</p>
    <ul class="partner-audiences">
      <li v-for="item in t.homePartners.audiences" :key="item">{{ item }}</li>
    </ul>
    <p class="partner-benefits">{{ t.homePartners.benefits }}</p>
    <div class="actions">
      <button type="button" @click="emit('navigate', 'partner')">{{ t.homePartners.ctaJoin }}</button>
      <button class="ghost" type="button" @click="emit('navigate', 'partner')">{{ t.homePartners.ctaLogin }}</button>
    </div>
  </section>

  <section v-if="t.homeFaq && t.faq?.items?.length" class="section narrow home-faq">
    <h2>{{ t.homeFaq.title }}</h2>
    <p class="lead">{{ t.homeFaq.lead }}</p>
    <div class="home-faq-list">
      <details v-for="item in t.faq.items.slice(0, 4)" :key="item.q">
        <summary>{{ item.q }}</summary>
        <p>{{ item.a }}</p>
      </details>
    </div>
    <div class="actions" style="margin-top: 1rem">
      <button class="ghost" type="button" @click="emit('navigate', 'faq')">{{ t.homeFaq.more }}</button>
    </div>
  </section>
</template>

<style scoped>
.hero-photo .hero-visual {
  position: absolute;
  inset: 0;
  overflow: hidden;
}
.hero-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 40%;
}
.hero-kicker {
  margin: 0 0 0.5rem;
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #7dd3f5;
}
.hero-price {
  margin: 0.5rem 0 0;
  font-weight: 800;
  font-size: 1.15rem;
  color: var(--navy, #062b4f);
  background: rgba(255, 255, 255, 0.96);
  display: inline-block;
  padding: 0.4rem 0.75rem;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(6, 43, 79, 0.22);
}
.hero-lost-found {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding-inline: 0.9rem;
}
.hero-lost-found-ico {
  width: 1.15rem;
  height: 1.15rem;
  flex-shrink: 0;
}
.hero-lost-found-label {
  white-space: nowrap;
}
@media (max-width: 520px) {
  .hero-lost-found-label {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    border: 0;
  }
  .hero-lost-found {
    padding-inline: 0.75rem;
    min-width: 2.75rem;
    justify-content: center;
  }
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
  color: rgba(255, 255, 255, 0.92);
}
.trust-strip li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.45em;
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background: #7dd3f5;
}
.channel-select {
  margin-top: 1.75rem;
  max-width: 44rem;
}
.channel-select-title {
  margin: 0 0 0.75rem;
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.88);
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
  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.96);
  color: inherit;
  cursor: pointer;
  box-shadow: 0 10px 28px rgba(6, 43, 79, 0.2);
}
.channel-option--partner {
  border-color: rgba(0, 165, 232, 0.65);
  background: linear-gradient(135deg, rgba(223, 243, 251, 0.98), rgba(255, 255, 255, 0.98));
  box-shadow: 0 12px 28px rgba(6, 43, 79, 0.22);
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
.channel-cta {
  margin-top: 0.35rem !important;
  font-weight: 700 !important;
  color: var(--sky-deep, #008fc9) !important;
}
.channel-option:hover {
  border-color: rgba(0, 165, 232, 0.45);
  background: #fff;
}
.home-price-block {
  text-align: center;
  padding: 1.75rem 1.25rem;
  border: 1px solid rgba(0, 165, 232, 0.28);
  border-radius: 16px;
  background: linear-gradient(180deg, #fff, rgba(223, 243, 251, 0.65));
}
.home-price-amount {
  margin: 0;
  font-size: 3.5rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--navy, #062b4f);
  line-height: 1;
}
.home-price-per {
  margin: 0.25rem 0 0.5rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 0.85rem;
  color: var(--sky-deep, #008fc9);
}
.home-price-note {
  margin: 0 auto 0.75rem;
  max-width: 28rem;
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--navy, #062b4f);
}
.home-price-facts {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem 1.25rem;
  font-weight: 600;
  color: #3d5368;
}
.home-price-includes {
  list-style: none;
  margin: 1.1rem auto 0;
  padding: 0;
  max-width: 26rem;
  text-align: left;
  display: grid;
  gap: 0.45rem;
}
.home-price-includes li {
  position: relative;
  padding-left: 1.15rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--navy, #062b4f);
}
.home-price-includes li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.45em;
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background: var(--sky, #00a5e8);
}
.home-partners {
  background:
    radial-gradient(680px 280px at 8% 0%, rgba(0, 165, 232, 0.12), transparent 60%),
    linear-gradient(180deg, #fff, rgba(232, 244, 250, 0.65));
  border-top: 1px solid rgba(212, 228, 239, 0.9);
  border-bottom: 1px solid rgba(212, 228, 239, 0.9);
}
.partner-kicker {
  margin: 0 0 0.4rem;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--sky-deep, #008fc9);
}
.partner-audiences {
  list-style: none;
  margin: 1rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.45rem;
  max-width: 36rem;
}
@media (min-width: 720px) {
  .partner-audiences {
    grid-template-columns: 1fr 1fr;
  }
}
.partner-audiences li {
  padding: 0.7rem 0.85rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(0, 165, 232, 0.18);
  font-weight: 600;
  color: var(--navy, #062b4f);
}
.partner-benefits {
  margin: 1rem 0 0;
  max-width: 40rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: #3d5368;
  line-height: 1.5;
}
.home-faq-list {
  display: grid;
  gap: 0.65rem;
}
.home-faq-list details {
  border: 1px solid rgba(0, 165, 232, 0.18);
  border-radius: 12px;
  background: #fff;
  padding: 0.85rem 1rem;
}
.home-faq-list summary {
  cursor: pointer;
  font-weight: 700;
  color: var(--navy, #062b4f);
}
.home-faq-list details p {
  margin: 0.65rem 0 0;
  color: #3d5368;
  line-height: 1.5;
}
.home-track-form {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 0.65rem;
  max-width: 32rem;
}
.home-track-form input {
  flex: 1 1 12rem;
  border-radius: 12px;
  border: 1px solid var(--line, #d4e4ef);
  padding: 13px 16px;
  min-height: 48px;
}
.home-track-form button[type='submit'] {
  flex: 0 0 auto;
  min-height: 48px;
}
.home-milestones {
  list-style: none;
  margin: 0 0 1rem;
  padding: 0;
  display: grid;
  gap: 0.35rem;
}
.home-milestones li {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--navy, #062b4f);
}
.home-milestones span {
  display: inline-grid;
  place-items: center;
  width: 1.4rem;
  height: 1.4rem;
  border-radius: 50%;
  background: rgba(0, 165, 232, 0.16);
  font-size: 0.72rem;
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
