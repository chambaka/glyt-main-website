<script setup>
defineProps({
  t: { type: Object, required: true }
})
const emit = defineEmits(['navigate'])

const explore = [
  { key: 'how', labelKey: 'how' },
  { key: 'about', labelKey: 'about' }
]
const support = [
  { key: 'track', labelKey: 'trackMyBag' },
  { key: 'faq', labelKey: 'faq' },
  { key: 'lost-and-found', labelKey: 'lostAndFound' },
  { key: 'contact', labelKey: 'contact' }
]
const partners = [
  { key: 'partner', labelKey: 'businessPartners' },
  { key: 'partner', labelKey: 'partnerLogin', hash: 'login' }
]

function go(item) {
  if (item.hash) {
    window.location.hash = `/${item.key}?tab=${item.hash}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  emit('navigate', item.key)
}
</script>

<template>
  <footer class="site-footer footer-v2">
    <div class="footer-inner footer-v2-inner">
      <div class="footer-brand-card">
        <button class="footer-logo" type="button" @click="emit('navigate', 'home')">
          <img src="/golyt-logo.png" :alt="t.brand" width="148" height="56" />
        </button>
        <p class="footer-blurb">{{ t.footer.rights }}</p>
        <button class="footer-cta" type="button" @click="emit('navigate', 'book')">
          {{ t.nav.book }}
        </button>
      </div>

      <div class="footer-cols footer-v2-cols">
        <div class="footer-col">
          <h3>{{ t.footer.explore }}</h3>
          <div class="footer-links">
            <button
              v-for="item in explore"
              :key="item.labelKey"
              type="button"
              @click="go(item)"
            >
              {{ t.nav[item.labelKey] || t.footer.links?.[item.labelKey] }}
            </button>
          </div>
        </div>

        <div class="footer-col">
          <h3>{{ t.footer.support }}</h3>
          <div class="footer-links">
            <button
              v-for="item in support"
              :key="item.labelKey"
              type="button"
              @click="go(item)"
            >
              {{ t.footer.links?.[item.labelKey] || t.nav[item.labelKey] }}
            </button>
          </div>
        </div>

        <div class="footer-col">
          <h3>{{ t.footer.partners }}</h3>
          <div class="footer-links">
            <button
              v-for="item in partners"
              :key="item.labelKey"
              type="button"
              @click="go(item)"
            >
              {{ t.footer.links?.[item.labelKey] || t.nav[item.labelKey] }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="footer-bar footer-v2-bar">
      <div class="footer-bar-links">
        <button type="button" @click="emit('navigate', 'terms')">{{ t.nav.terms }}</button>
        <button type="button" @click="emit('navigate', 'privacy')">{{ t.nav.privacy }}</button>
      </div>
      <a
        v-if="t.whatsapp?.href"
        class="footer-whatsapp"
        :href="t.whatsapp.href"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12.04 2C6.58 2 2.15 6.4 2.15 11.84c0 1.96.58 3.78 1.58 5.32L2 22l4.98-1.64a9.86 9.86 0 004.99 1.27h.01c5.46 0 9.89-4.4 9.89-9.84C21.87 6.4 17.5 2 12.04 2zm5.75 14.07c-.24.67-1.4 1.23-1.93 1.31-.5.07-1.12.1-1.81-.11-.42-.13-.95-.31-1.64-.61-2.88-1.24-4.76-4.13-4.9-4.32-.14-.19-1.14-1.51-1.14-2.88 0-1.37.72-2.04.97-2.32.25-.28.55-.35.73-.35h.53c.17 0 .4-.06.62.47.24.58.81 2 .88 2.14.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.37-.42.5-.14.14-.28.29-.12.56.16.28.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.28.36-.23.61-.14.25.1 1.58.75 1.85.88.27.14.45.2.52.31.07.1.07.6-.17 1.27z"
          />
        </svg>
        {{ t.whatsapp.label }}
      </a>
    </div>
  </footer>
</template>
