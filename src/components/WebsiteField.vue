<script setup>
defineProps({
  modelValue: { type: String, default: '' },
  id: { type: String, default: '' },
  required: { type: Boolean, default: false },
  placeholder: { type: String, default: 'www.company.com' },
  disabled: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue'])

function onInput(event) {
  let value = String(event.target.value || '')
  // Strip pasted protocol so the locked https:// prefix stays unique.
  value = value.replace(/^https?:\/\//i, '').replace(/\s+/g, '')
  emit('update:modelValue', value)
}
</script>

<template>
  <div class="website-field">
    <span class="website-prefix" aria-hidden="true">https://</span>
    <input
      class="website-host"
      :id="id || undefined"
      type="text"
      inputmode="url"
      autocomplete="url"
      spellcheck="false"
      :required="required"
      :disabled="disabled"
      :placeholder="placeholder"
      :aria-label="`Website host after https://`"
      :value="modelValue"
      @input="onInput"
    />
  </div>
</template>

<style scoped>
.website-field {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: stretch;
  border: 1.5px solid rgba(6, 43, 79, 0.22);
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.website-prefix {
  display: inline-flex;
  align-items: center;
  padding: 0 12px;
  background: rgba(0, 165, 232, 0.1);
  border-right: 1px solid rgba(0, 165, 232, 0.22);
  color: var(--navy, #062b4f);
  font-weight: 800;
  font-size: 0.9rem;
  letter-spacing: 0.01em;
  user-select: none;
  white-space: nowrap;
}

.website-host {
  width: 100%;
  min-height: 44px;
  border: 0 !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  background: transparent;
  padding-left: 12px;
}

.website-field:focus-within {
  outline: 2px solid rgba(0, 165, 232, 0.35);
  outline-offset: 1px;
}
</style>
