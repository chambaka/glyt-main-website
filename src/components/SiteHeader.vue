<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'

const props = defineProps({
  page: { type: String, required: true },
  t: { type: Object, required: true },
  signedIn: { type: Boolean, default: false }
})

const emit = defineEmits(['navigate', 'toggle-lang'])

const open = ref(false)

/** V2 primary nav: How · Track · Partner Portal · Support */
const links = [
  {
    key: 'how',
    // 1-2-3 process icon
    icon: 'M5.2 6.2h3.1v3.1H5.2V6.2zm5.25 0h3.1v3.1h-3.1V6.2zm5.25 0h3.1v3.1h-3.1V6.2zM5.2 11.45h3.1v3.1H5.2v-3.1zm5.25 0h3.1v3.1h-3.1v-3.1zM5.2 16.7h3.1v3.1H5.2v-3.1z'
  },
  {
    key: 'track',
    // tracking pin
    icon: 'M12 2.8c-3.7 0-6.7 2.9-6.7 6.6 0 4.6 5.3 10.1 6.3 11.1.2.2.6.2.8 0 1-1 6.3-6.5 6.3-11.1 0-3.7-3-6.6-6.7-6.6zm0 9a2.4 2.4 0 110-4.8 2.4 2.4 0 010 4.8z'
  },
  {
    key: 'partner',
    icon: 'M4 7.2A2.2 2.2 0 016.2 5h4.1c.5 0 1 .2 1.3.6L13 7h4.8A2.2 2.2 0 0120 9.2v7.6A2.2 2.2 0 0117.8 19H6.2A2.2 2.2 0 014 16.8V7.2zm4.2 4.3h7.6v1.6H8.2v-1.6zm0 3.2h5.2v1.6H8.2v-1.6z'
  },
  {
    key: 'support',
    icon: 'M4.5 5.5A2.5 2.5 0 017 3h10a2.5 2.5 0 012.5 2.5v7A2.5 2.5 0 0117 15h-4.2L9 18.2V15H7A2.5 2.5 0 014.5 12.5v-7zM8 7.2h8v1.6H8V7.2zm0 3.2h5.5v1.6H8v-1.6z'
  }
]

function go(key) {
  open.value = false
  document.body.classList.remove('nav-locked')
  emit('navigate', key)
}

function toggleMenu() {
  open.value = !open.value
  document.body.classList.toggle('nav-locked', open.value)
}

function onKey(e) {
  if (e.key === 'Escape' && open.value) {
    open.value = false
    document.body.classList.remove('nav-locked')
  }
}

watch(
  () => props.page,
  () => {
    open.value = false
    document.body.classList.remove('nav-locked')
  }
)

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  document.body.classList.remove('nav-locked')
})
</script>

<template>
  <header class="site-header" :class="{ 'menu-open': open }">
    <div class="header-bar">
      <button class="brand-block" type="button" :aria-label="t.brand" @click="go('home')">
        <img class="brand-logo" src="/golyt-logo.png" :alt="t.brand" width="148" height="56" />
        <span class="brand-tagline">{{ t.tagline }}</span>
      </button>

      <nav class="nav-desktop" aria-label="Primary">
        <div class="nav-island">
          <button
            v-for="item in links"
            :key="item.key"
            type="button"
            class="nav-link"
            :class="{ on: page === item.key }"
            @click="go(item.key)"
          >
            <svg class="nav-ico" viewBox="0 0 24 24" aria-hidden="true">
              <path :d="item.icon" fill="currentColor" />
            </svg>
            <span>{{ t.nav[item.key] }}</span>
          </button>
        </div>

        <div class="nav-actions">
          <button class="nav-cta" type="button" @click="go('book')">
            <svg class="nav-ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8c-3.7 0-6.7 2.9-6.7 6.6 0 4.6 5.3 10.1 6.3 11.1.2.2.6.2.8 0 1-1 6.3-6.5 6.3-11.1 0-3.7-3-6.6-6.7-6.6zm0 9a2.4 2.4 0 110-4.8 2.4 2.4 0 010 4.8z" fill="currentColor" />
            </svg>
            {{ t.nav.book }}
          </button>
          <button class="lang" type="button" @click="emit('toggle-lang')" :aria-label="`Language ${t.lang}`">
            {{ t.lang }}
          </button>
        </div>
      </nav>

      <div class="header-tools">
        <button class="nav-cta mobile-book" type="button" @click="go('book')">
          <svg class="nav-ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2.8c-3.7 0-6.7 2.9-6.7 6.6 0 4.6 5.3 10.1 6.3 11.1.2.2.6.2.8 0 1-1 6.3-6.5 6.3-11.1 0-3.7-3-6.6-6.7-6.6zm0 9a2.4 2.4 0 110-4.8 2.4 2.4 0 010 4.8z" fill="currentColor" />
          </svg>
          <span class="mobile-book-label">{{ t.nav.bookShort || t.nav.book }}</span>
        </button>
        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="open"
          aria-controls="mobile-nav"
          @click="toggleMenu"
        >
          <span class="sr-only">{{ open ? 'Close menu' : 'Open menu' }}</span>
          <span class="burger" aria-hidden="true">
            <i /><i /><i />
          </span>
        </button>
      </div>
    </div>

    <div class="nav-scrim" :hidden="!open" @click="toggleMenu" />

    <nav
      id="mobile-nav"
      class="nav-drawer"
      aria-label="Mobile"
      :hidden="!open"
    >
      <div class="drawer-list">
        <button
          v-for="(item, index) in links"
          :key="item.key"
          type="button"
          class="drawer-link"
          :class="{ on: page === item.key }"
          :style="{ '--i': index }"
          @click="go(item.key)"
        >
          <span class="drawer-ico" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path :d="item.icon" fill="currentColor" />
            </svg>
          </span>
          <span class="drawer-copy">
            <span class="drawer-label">{{ t.nav[item.key] }}</span>
          </span>
          <svg class="drawer-chevron" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9.5 6.5l5 5.5-5 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          class="drawer-link"
          :style="{ '--i': links.length }"
          @click="emit('toggle-lang'); open = false; document.body.classList.remove('nav-locked')"
        >
          <span class="drawer-ico drawer-lang" aria-hidden="true">{{ t.lang }}</span>
          <span class="drawer-copy">
            <span class="drawer-label">{{ t.lang }}</span>
          </span>
        </button>
      </div>
    </nav>
  </header>
</template>
