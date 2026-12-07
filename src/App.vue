<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { api } from './api'
import { createI18n, loadSavedLang } from './i18n'
import { useSession } from './composables/useSession'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import HomePage from './pages/HomePage.vue'
import HowPage from './pages/HowPage.vue'
import ServicesPage from './pages/ServicesPage.vue'
import PricingPage from './pages/PricingPage.vue'
import AboutPage from './pages/AboutPage.vue'
import ContactPage from './pages/ContactPage.vue'
import FaqPage from './pages/FaqPage.vue'
import GuidePage from './pages/GuidePage.vue'
import LegalPage from './pages/LegalPage.vue'
import BookPage from './pages/BookPage.vue'
import TrackPage from './pages/TrackPage.vue'
import AccountPage from './pages/AccountPage.vue'
import SupportPage from './pages/SupportPage.vue'
import LostAndFoundPage from './pages/LostAndFoundPage.vue'
import PartnerPage from './pages/PartnerPage.vue'
import AppDialogs from './components/AppDialogs.vue'
import { notify } from './dialog'

const i18n = createI18n(loadSavedLang())
const lang = ref(i18n.lang)
const t = computed(() => {
  // Depend on lang so toggle() invalidates translations.
  void lang.value
  return i18n.t()
})
const unsubscribe = i18n.subscribe((next) => {
  lang.value = next
})

const page = ref(readHash())
const pricing = ref(null)
const pricingError = ref('')
const pricingLoading = ref(false)
const { signedIn, loadMe } = useSession()

const whatsappHref = computed(() => {
  const base = t.value.whatsapp?.href
  if (!base) return ''
  const message = t.value.whatsapp?.message
  if (!message) return base
  const sep = base.includes('?') ? '&' : '?'
  return `${base}${sep}text=${encodeURIComponent(message)}`
})

function readHash() {
  const raw = (window.location.hash || '#/home').replace(/^#\/?/, '')
  const key = raw.split('?')[0] || 'home'
  const allowed = new Set([
    'home', 'how', 'guide', 'services', 'pricing', 'about', 'contact', 'faq',
    'terms', 'privacy', 'book', 'track', 'account', 'support', 'lost-and-found', 'partner'
  ])
  return allowed.has(key) ? key : 'home'
}

function navigate(next) {
  page.value = next
  window.location.hash = `/${next}`
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function onHashChange() {
  page.value = readHash()
}

async function loadPricing() {
  pricingLoading.value = true
  pricingError.value = ''
  try {
    pricing.value = await api('/api/v1/pricing')
  } catch (err) {
    pricing.value = null
    pricingError.value = err.message
    await notify.error(err.message || t.value.common.error, { title: t.value.pricing?.title || 'Pricing' })
  } finally {
    pricingLoading.value = false
  }
}

watch(page, (next) => {
  const navKey = next === 'lost-and-found' ? 'lostAndFound' : next
  document.title = `${t.value.brand} · ${t.value.nav[navKey] || t.value.brand}`
})

onMounted(async () => {
  window.addEventListener('hashchange', onHashChange)
  const navKey = page.value === 'lost-and-found' ? 'lostAndFound' : page.value
  document.title = `${t.value.brand} · ${t.value.nav[navKey] || t.value.brand}`
  await loadPricing()
  if (signedIn.value) await loadMe()
})

onUnmounted(() => {
  window.removeEventListener('hashchange', onHashChange)
  unsubscribe()
})
</script>

<template>
  <div class="shell" :lang="lang">
    <AppDialogs />
    <SiteHeader
      :page="page"
      :t="t"
      :signed-in="signedIn"
      @navigate="navigate"
      @toggle-lang="i18n.toggle()"
    />

    <main>
      <HomePage v-if="page === 'home'" :t="t" @navigate="navigate" />
      <HowPage v-else-if="page === 'how'" :t="t" @navigate="navigate" />
      <GuidePage v-else-if="page === 'guide'" :t="t" @navigate="navigate" />
      <ServicesPage
        v-else-if="page === 'services'"
        :t="t"
        :pricing="pricing"
        :loading="pricingLoading"
        :error="pricingError"
      />
      <PricingPage
        v-else-if="page === 'pricing'"
        :t="t"
        :pricing="pricing"
        :error="pricingError"
        @navigate="navigate"
      />
      <AboutPage v-else-if="page === 'about'" :t="t" />
      <ContactPage v-else-if="page === 'contact'" :t="t" :signed-in="signedIn" @navigate="navigate" />
      <FaqPage v-else-if="page === 'faq'" :t="t" @navigate="navigate" />
      <LegalPage v-else-if="page === 'terms'" :title="t.terms.title" :paragraphs="t.terms.body" />
      <LegalPage v-else-if="page === 'privacy'" :title="t.privacy.title" :paragraphs="t.privacy.body" />
      <BookPage
        v-else-if="page === 'book'"
        :t="t"
        :pricing="pricing"
        :pricing-loading="pricingLoading"
        :pricing-error="pricingError"
        :signed-in="signedIn"
        @navigate="navigate"
        @retry-pricing="loadPricing"
      />
      <TrackPage v-else-if="page === 'track'" :t="t" @navigate="navigate" />
      <AccountPage v-else-if="page === 'account'" :t="t" @navigate="navigate" />
      <SupportPage v-else-if="page === 'support'" :t="t" @navigate="navigate" />
      <LostAndFoundPage v-else-if="page === 'lost-and-found'" :t="t" @navigate="navigate" />
      <PartnerPage v-else-if="page === 'partner'" :t="t" />
    </main>

    <SiteFooter :t="t" @navigate="navigate" />

    <a
      v-if="t.whatsapp?.href"
      class="whatsapp-fab"
      :href="whatsappHref"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="t.whatsapp.label"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12.04 2c-5.46 0-9.91 4.44-9.91 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.9-4.44 9.9-9.9C21.94 6.44 17.5 2 12.04 2zm5.8 14.1c-.24.68-1.4 1.25-1.93 1.33-.5.08-1.12.11-1.81-.11-.42-.14-.95-.31-1.64-.6-2.88-1.24-4.76-4.15-4.9-4.34-.15-.19-1.18-1.57-1.18-3 0-1.42.74-2.12 1-2.41.26-.29.57-.36.76-.36h.55c.18 0 .41-.07.64.49.24.58.81 2 .88 2.14.07.15.12.32.02.51-.1.19-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.19.73-.85.93-1.14.19-.29.39-.24.65-.15.26.1 1.66.78 1.95.93.29.14.48.22.55.34.07.12.07.7-.17 1.38z"
        />
      </svg>
      <span>{{ t.whatsapp.label }}</span>
    </a>
  </div>
</template>
