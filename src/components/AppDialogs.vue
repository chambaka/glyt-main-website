<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { closeDialog, dialogState } from '../dialog'

const toneClass = computed(() => `tone-${dialogState.tone}`)

function onKeydown(event) {
  if (!dialogState.open) return
  if (event.key === 'Escape') {
    event.preventDefault()
    closeDialog(dialogState.mode === 'confirm' ? false : true)
  }
  if (event.key === 'Enter' && dialogState.mode === 'alert') {
    event.preventDefault()
    closeDialog(true)
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <div
      v-if="dialogState.open"
      class="site-dialog-backdrop"
      role="presentation"
      @click.self="dialogState.mode === 'confirm' ? closeDialog(false) : closeDialog(true)"
    >
      <div
        class="site-dialog-panel"
        :class="toneClass"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="site-dialog-title"
        aria-describedby="site-dialog-message"
      >
        <div class="site-dialog-head">
          <span class="site-dialog-badge" aria-hidden="true">
            <svg
              v-if="dialogState.tone === 'success'"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <svg
              v-else-if="dialogState.tone === 'error' || dialogState.tone === 'danger'"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
            <svg
              v-else-if="dialogState.tone === 'warn'"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <svg
              v-else
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          </span>
          <div class="site-dialog-copy">
            <h3 id="site-dialog-title">{{ dialogState.title }}</h3>
            <p id="site-dialog-message" class="site-dialog-message">{{ dialogState.message }}</p>
            <p v-if="dialogState.detail" class="site-dialog-detail">{{ dialogState.detail }}</p>
          </div>
        </div>

        <div class="site-dialog-actions">
          <button
            v-if="dialogState.mode === 'confirm'"
            class="site-dialog-btn secondary"
            type="button"
            @click="closeDialog(false)"
          >
            {{ dialogState.cancelLabel }}
          </button>
          <button
            type="button"
            class="site-dialog-btn"
            :class="{
              danger: dialogState.tone === 'danger' || dialogState.tone === 'error',
              primary: dialogState.tone !== 'danger' && dialogState.tone !== 'error'
            }"
            @click="closeDialog(true)"
          >
            {{ dialogState.confirmLabel }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
