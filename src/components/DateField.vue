<script setup>
import { ref, watch } from 'vue'
import { displayToIsoDate, isoToDisplayDate } from '../format'

const props = defineProps({
  modelValue: { type: String, default: '' },
  required: { type: Boolean, default: false },
  id: { type: String, default: undefined }
})

const emit = defineEmits(['update:modelValue'])

const display = ref(isoToDisplayDate(props.modelValue))
const invalid = ref(false)

watch(
  () => props.modelValue,
  (iso) => {
    const next = isoToDisplayDate(iso)
    if (displayToIsoDate(display.value) !== iso) {
      display.value = next
      invalid.value = false
    }
  }
)

function onInput(event) {
  display.value = event.target.value
  const iso = displayToIsoDate(display.value)
  if (iso) {
    invalid.value = false
    emit('update:modelValue', iso)
  } else if (!String(display.value).trim()) {
    invalid.value = false
    emit('update:modelValue', '')
  }
}

function commitText() {
  const iso = displayToIsoDate(display.value)
  if (iso === '') {
    invalid.value = false
    display.value = ''
    emit('update:modelValue', '')
    return
  }
  if (iso == null) {
    invalid.value = true
    return
  }
  invalid.value = false
  display.value = isoToDisplayDate(iso)
  emit('update:modelValue', iso)
}

function onPicker(event) {
  const iso = event.target.value || ''
  invalid.value = false
  display.value = isoToDisplayDate(iso)
  emit('update:modelValue', iso)
}
</script>

<template>
  <div class="date-field" :class="{ invalid }">
    <input
      :id="id"
      class="date-field__text"
      type="text"
      inputmode="numeric"
      autocomplete="off"
      placeholder="DD/MM/YYYY"
      maxlength="10"
      :value="display"
      :required="required"
      :aria-invalid="invalid || undefined"
      @input="onInput"
      @blur="commitText"
      @change="commitText"
    />
    <input
      class="date-field__picker"
      type="date"
      :value="modelValue || ''"
      tabindex="-1"
      aria-label="Calendar"
      @change="onPicker"
    />
  </div>
</template>
