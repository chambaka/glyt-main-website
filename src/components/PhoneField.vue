<script setup>
import { computed } from 'vue'
import { DEFAULT_DIAL_ISO, DIAL_CODE_OPTIONS, dialCodeByIso } from '../dialCodes'

const props = defineProps({
  iso: { type: String, default: DEFAULT_DIAL_ISO },
  modelValue: { type: String, default: '' },
  id: { type: String, default: '' },
  required: { type: Boolean, default: false },
  placeholder: { type: String, default: '712 345 678' },
  disabled: { type: Boolean, default: false }
})

const emit = defineEmits(['update:iso', 'update:modelValue'])

const dialLabel = computed(() => dialCodeByIso(props.iso)?.dial || '+255')

function onIsoChange(event) {
  emit('update:iso', event.target.value)
}

function onNationalInput(event) {
  const cleaned = event.target.value.replace(/[^\d\s]/g, '')
  emit('update:modelValue', cleaned)
}
</script>

<template>
  <div class="phone-field">
    <label class="sr-only" :for="id ? `${id}-dial` : undefined">Country code</label>
    <div class="phone-dial-wrap">
      <span class="phone-dial-lock" aria-hidden="true">{{ dialLabel }}</span>
      <select
        class="phone-dial"
        :id="id ? `${id}-dial` : undefined"
        :value="iso"
        :disabled="disabled"
        :aria-label="`Country code ${dialLabel}`"
        :title="dialLabel"
        @change="onIsoChange"
      >
        <option v-for="opt in DIAL_CODE_OPTIONS" :key="`${opt.iso}-${opt.dial}`" :value="opt.iso">
          {{ opt.label }}
        </option>
      </select>
    </div>
    <input
      class="phone-national"
      :id="id || undefined"
      type="tel"
      inputmode="tel"
      autocomplete="tel-national"
      :required="required"
      :disabled="disabled"
      :placeholder="placeholder"
      :value="modelValue"
      @input="onNationalInput"
    />
  </div>
</template>

<style scoped>
.phone-field {
  display: grid;
  grid-template-columns: minmax(8.5rem, 10.5rem) minmax(0, 1fr);
  gap: 8px;
  align-items: stretch;
}

.phone-dial-wrap {
  position: relative;
  display: grid;
}

.phone-dial-lock {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1;
  pointer-events: none;
  color: var(--navy, #062b4f);
  font-weight: 800;
  font-size: 0.92rem;
}

.phone-dial,
.phone-national {
  width: 100%;
  min-height: 44px;
  border-radius: 12px;
}

.phone-dial {
  appearance: none;
  -webkit-appearance: none;
  padding: 0 28px 0 12px;
  font-weight: 700;
  color: transparent;
  caret-color: transparent;
  background:
    linear-gradient(180deg, #ffffff, #f3f9fc);
  border: 1.5px solid rgba(6, 43, 79, 0.22);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);
  cursor: pointer;
  background-image:
    linear-gradient(180deg, #ffffff, #f3f9fc),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%23062b4f' d='M1.1 1.2L6 6.1l4.9-4.9 1.1 1.1L6 8.2 0 2.3z'/%3E%3C/svg%3E");
  background-repeat: no-repeat, no-repeat;
  background-position: 0 0, right 10px center;
  background-size: auto, 10px 7px;
}

.phone-dial:focus,
.phone-national:focus {
  outline: 2px solid rgba(0, 165, 232, 0.35);
  outline-offset: 1px;
}

.phone-dial option {
  color: var(--navy, #062b4f);
  font-weight: 600;
}

@media (max-width: 640px) {
  .phone-field {
    grid-template-columns: minmax(7.5rem, 9.5rem) minmax(0, 1fr);
  }
}
</style>
