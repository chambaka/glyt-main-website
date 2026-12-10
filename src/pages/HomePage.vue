<script setup>
import { ref } from 'vue'
import { notify } from '../dialog'

defineProps({
  t: { type: Object, required: true }
})
const emit = defineEmits(['navigate'])

const openFaq = ref(null)
const showEnquiry = ref(false)
const enquiryBusy = ref(false)
const enquirySent = ref(false)
const enquiry = ref({
  businessName: '',
  contactPerson: '',
  email: '',
  phone: '',
  message: ''
})

function toggleFaq(index) {
  openFaq.value = openFaq.value === index ? null : index
}

function openPartnerLogin() {
  window.location.hash = '/partner?tab=login'
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function openEnquiry() {
  showEnquiry.value = true
  enquirySent.value = false
}

async function submitEnquiry() {
  const email = (enquiry.value.email || '').trim()
  const businessName = (enquiry.value.businessName || '').trim()
  if (!businessName || !enquiry.value.contactPerson.trim() || !email || !enquiry.value.phone.trim()) {
    await notify.warn('Please fill in all required fields.', { title: 'Check your details' })
    return
  }
  enquiryBusy.value = true
  try {
    const subject = encodeURIComponent(`Business Partner enquiry — ${businessName}`)
    const body = encodeURIComponent(
      [
        `Business name: ${businessName}`,
        `Contact person: ${enquiry.value.contactPerson.trim()}`,
        `Email: ${email}`,
        `Phone / WhatsApp: ${enquiry.value.phone.trim()}`,
        '',
        enquiry.value.message.trim() || '(no message)'
      ].join('\n')
    )
    const to = 'hello@golyt.example'
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`
    enquirySent.value = true
    showEnquiry.value = false
    enquiry.value = {
      businessName: '',
      contactPerson: '',
      email: '',
      phone: '',
      message: ''
    }
  } finally {
    enquiryBusy.value = false
  }
}
</script>

<template>
  <section class="hero-bleed hero-photo hero-v2">
    <div class="hero-visual" aria-hidden="true">
      <img
        class="hero-v2-img"
        src="/images/hero-v2.jpg"
        alt=""
        width="1920"
        height="1080"
        decoding="async"
        fetchpriority="high"
      />
      <div class="hero-veil"></div>
      <div class="hero-grain"></div>
    </div>

    <div class="hero-content">
      <p class="hero-kicker reveal">{{ t.hero.kicker }}</p>
      <h1 class="reveal delay-1">{{ t.hero.headline }}</h1>
      <p class="hero-support reveal delay-2">{{ t.hero.support }}</p>
      <p v-if="t.hero.priceLine" class="hero-price reveal delay-2">{{ t.hero.priceLine }}</p>
      <div class="actions reveal delay-3">
        <button type="button" @click="emit('navigate', 'book')">{{ t.hero.ctaBook }}</button>
        <button class="ghost" type="button" @click="emit('navigate', 'track')">{{ t.hero.ctaTrack }}</button>
      </div>
    </div>
  </section>

  <section class="section how-v2">
    <div class="how-v2-grid">
      <div class="how-v2-copy">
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
        <div class="actions">
          <button class="ghost" type="button" @click="emit('navigate', 'guide')">{{ t.how.guideCta }}</button>
        </div>
      </div>

      <div class="how-v2-media">
        <div class="how-collage">
          <img class="how-tall" src="/images/how-intake.jpg" alt="" width="640" height="900" loading="lazy" />
          <div class="how-stack">
            <img src="/images/how-van.jpg" alt="" width="640" height="420" loading="lazy" />
            <img src="/images/how-hotel.jpg" alt="" width="640" height="420" loading="lazy" />
          </div>
        </div>
        <ol class="how-status-strip" aria-label="Tracking statuses">
          <li v-for="(label, index) in t.how.statuses" :key="label">
            <span>{{ index + 1 }}</span>
            {{ label }}
          </li>
        </ol>
      </div>
    </div>
  </section>

  <section class="section pricing-v2">
    <div class="pricing-v2-inner">
      <div class="pricing-v2-copy">
        <h2>{{ t.homePricing.title }}</h2>
        <p class="pricing-v2-amount">{{ t.homePricing.amount }}</p>
        <p class="pricing-v2-per">{{ t.homePricing.per }}</p>
        <p class="pricing-v2-excess">{{ t.homePricing.excess }}</p>
      </div>
      <ul class="pricing-v2-includes">
        <li v-for="item in t.homePricing.includes" :key="item">
          <span class="pricing-check" aria-hidden="true">✓</span>
          {{ item }}
        </li>
      </ul>
      <button type="button" @click="emit('navigate', 'book')">{{ t.homePricing.cta }}</button>
    </div>
  </section>

  <section class="section partners-v2">
    <div class="partners-v2-grid">
      <div class="partners-v2-copy">
        <p class="section-kicker">{{ t.homePartners.kicker }}</p>
        <h2>{{ t.homePartners.title }}</h2>
        <p class="lead">{{ t.homePartners.lead }}</p>
        <div class="partner-benefit-grid">
          <article
            v-for="(benefit, index) in t.homePartners.benefits"
            :key="benefit"
            class="partner-benefit"
            :class="`partner-benefit--${index}`"
          >
            {{ benefit }}
          </article>
        </div>
        <div class="actions">
          <button type="button" @click="openEnquiry">{{ t.homePartners.ctaJoin }}</button>
          <button class="ghost" type="button" @click="openPartnerLogin">{{ t.homePartners.ctaLogin }}</button>
        </div>
        <p v-if="enquirySent" class="enquiry-sent">{{ t.homePartners.sent }}</p>
      </div>
      <figure class="partners-v2-photo">
        <img src="/images/partners-collab.jpg" alt="" width="900" height="700" loading="lazy" />
      </figure>
    </div>

    <div v-if="showEnquiry" class="enquiry-panel" role="dialog" aria-modal="true">
      <div class="enquiry-card">
        <h3>{{ t.homePartners.enquiryTitle }}</h3>
        <p class="muted">{{ t.homePartners.enquiryLead }}</p>
        <form novalidate @submit.prevent="submitEnquiry">
          <label>{{ t.homePartners.fields.businessName }}</label>
          <input v-model="enquiry.businessName" required />
          <label>{{ t.homePartners.fields.contactPerson }}</label>
          <input v-model="enquiry.contactPerson" required />
          <label>{{ t.homePartners.fields.email }}</label>
          <input v-model="enquiry.email" type="email" required />
          <label>{{ t.homePartners.fields.phone }}</label>
          <input v-model="enquiry.phone" type="tel" required />
          <label>{{ t.homePartners.fields.message }}</label>
          <textarea v-model="enquiry.message" rows="3" />
          <div class="actions">
            <button type="submit" :disabled="enquiryBusy">
              {{ enquiryBusy ? t.homePartners.sending : t.homePartners.submit }}
            </button>
            <button class="ghost" type="button" @click="showEnquiry = false">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  </section>

  <section class="section faq-v2">
    <h2>{{ t.homeFaq.title }}</h2>
    <p class="lead">{{ t.homeFaq.lead }}</p>
    <div class="faq-v2-list">
      <div
        v-for="(item, index) in t.homeFaq.items"
        :key="item.q"
        class="faq-v2-item"
        :class="{ open: openFaq === index }"
      >
        <button type="button" class="faq-v2-q" :aria-expanded="openFaq === index" @click="toggleFaq(index)">
          <span>{{ item.q }}</span>
          <span class="faq-v2-toggle" aria-hidden="true">{{ openFaq === index ? '−' : '+' }}</span>
        </button>
        <div v-show="openFaq === index" class="faq-v2-a">
          <p>{{ item.a }}</p>
        </div>
      </div>
    </div>
    <div class="actions">
      <button class="ghost" type="button" @click="emit('navigate', 'faq')">{{ t.homeFaq.more }}</button>
    </div>
  </section>
</template>

<style scoped>
.hero-v2 .hero-visual {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  background: #041c34;
}

.hero-v2-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 46% center;
  transform: scale(1.03);
  animation: hero-ken-v2 28s ease-in-out infinite alternate;
}

.hero-v2 .hero-veil {
  z-index: 1;
  background:
    linear-gradient(
      105deg,
      rgba(4, 28, 52, 0.9) 0%,
      rgba(6, 43, 79, 0.78) 26%,
      rgba(6, 43, 79, 0.32) 48%,
      rgba(6, 43, 79, 0.08) 66%,
      transparent 80%
    ),
    linear-gradient(180deg, rgba(4, 28, 52, 0.22) 0%, transparent 38%, rgba(4, 28, 52, 0.32) 100%);
}

.hero-v2 .hero-content {
  position: relative;
  z-index: 2;
}

.hero-v2 .hero-content > * {
  max-width: 34rem;
}

.hero-grain {
  position: absolute;
  inset: 0;
  z-index: 1;
  opacity: 0.12;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");
}

@keyframes hero-ken-v2 {
  from { transform: scale(1.04) translate3d(0, 0, 0); }
  to { transform: scale(1.1) translate3d(-1.5%, 1%, 0); }
}

.section-kicker {
  margin: 0 0 8px;
  color: var(--sky-deep, #008fc7);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.how-v2,
.pricing-v2,
.partners-v2,
.faq-v2 {
  width: min(1180px, calc(100% - 40px));
  padding-top: 64px;
  padding-bottom: 48px;
}

.how-v2-grid,
.partners-v2-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 36px;
  align-items: start;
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

.how-collage {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 12px;
  min-height: 420px;
}

.how-tall,
.how-stack img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 18px;
  display: block;
}

.how-tall { min-height: 420px; }

.how-stack {
  display: grid;
  gap: 12px;
  grid-template-rows: 1fr 1fr;
}

.how-status-strip {
  list-style: none;
  margin: 14px 0 0;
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

.pricing-v2-inner {
  display: grid;
  grid-template-columns: 1fr 1.2fr auto;
  gap: 28px;
  align-items: center;
  padding: 28px 32px;
  border-radius: 22px;
  background:
    linear-gradient(135deg, rgba(6, 43, 79, 0.96), rgba(0, 143, 199, 0.92));
  color: #fff;
  box-shadow: 0 18px 40px rgba(6, 43, 79, 0.18);
}

.pricing-v2-amount {
  margin: 0.35rem 0 0;
  font-size: clamp(2.4rem, 4vw, 3.2rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1;
}

.pricing-v2-per,
.pricing-v2-excess {
  margin: 0.35rem 0 0;
  opacity: 0.92;
  font-weight: 600;
  font-size: 0.9rem;
}

.pricing-v2-includes {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 18px;
}

.pricing-v2-includes li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-weight: 600;
  font-size: 0.92rem;
}

.pricing-check {
  color: #7dd3f5;
  font-weight: 800;
}

.pricing-v2-inner button {
  justify-self: end;
  white-space: nowrap;
}

.partner-benefit-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin: 1.25rem 0 1.4rem;
}

.partner-benefit {
  padding: 14px 16px;
  border-radius: 14px;
  background: #fff;
  border: 1px solid rgba(6, 43, 79, 0.12);
  color: var(--navy, #062b4f);
  font-weight: 700;
  font-size: 0.92rem;
  box-shadow: 0 8px 18px rgba(6, 43, 79, 0.04);
}

.partner-benefit--2 {
  grid-column: 1 / -1;
  justify-self: center;
  width: min(100%, 280px);
  text-align: center;
}

.partners-v2-photo {
  margin: 0;
  border-radius: 22px;
  overflow: hidden;
  min-height: 360px;
  box-shadow: 0 18px 40px rgba(6, 43, 79, 0.12);
}

.partners-v2-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  min-height: 360px;
}

.enquiry-sent {
  margin-top: 1rem;
  color: var(--sky-deep, #008fc7);
  font-weight: 600;
}

.enquiry-panel {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(4, 28, 52, 0.45);
  backdrop-filter: blur(4px);
}

.enquiry-card {
  width: min(480px, 100%);
  padding: 24px;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 24px 50px rgba(6, 43, 79, 0.22);
}

.enquiry-card label {
  display: block;
  margin: 12px 0 6px;
  font-weight: 700;
  font-size: 0.86rem;
}

.enquiry-card input,
.enquiry-card textarea {
  width: 100%;
}

.faq-v2-list {
  display: grid;
  gap: 10px;
  margin: 1.25rem 0 1.25rem;
}

.faq-v2-item {
  border: 1px solid rgba(6, 43, 79, 0.16);
  border-radius: 14px;
  background: #fff;
  overflow: hidden;
}

.faq-v2-q {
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

.faq-v2-toggle {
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

.faq-v2-a {
  padding: 0 16px 14px;
}

.faq-v2-a p {
  margin: 0;
  color: var(--muted, #3d5368);
  line-height: 1.55;
}

@media (max-width: 960px) {
  .how-v2-grid,
  .partners-v2-grid,
  .pricing-v2-inner {
    grid-template-columns: 1fr;
  }

  .pricing-v2-inner button {
    justify-self: start;
  }

  .how-status-strip {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .how-status-strip li {
    grid-template-columns: auto 1fr;
    justify-items: start;
    text-align: left;
    align-items: center;
    font-size: 0.82rem;
  }
}

@media (max-width: 640px) {
  .pricing-v2-includes {
    grid-template-columns: 1fr;
  }

  .how-collage {
    grid-template-columns: 1fr;
  }

  .how-tall {
    min-height: 260px;
  }
}
</style>
