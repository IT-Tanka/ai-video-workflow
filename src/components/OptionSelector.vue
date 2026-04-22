<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: null,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  options: {
    type: Array,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])

function selectOption(option) {
  if (props.disabled) return
  emit('update:modelValue', option)
}
</script>

<template>
  <div class="option-selector">
    <div class="label">{{ props.label }}</div>

    <div class="options" role="list">
      <button
        v-for="option in props.options"
        :key="option"
        class="option"
        :class="{ active: props.modelValue === option }"
        type="button"
        :disabled="props.disabled"
        :aria-pressed="props.modelValue === option"
        @click="selectOption(option)"
      >
        {{ option }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.option-selector {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.label {
  font-size: 14px;
  font-weight: 600;
  color: #111827;
}

.options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.option {
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #111827;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.15s;
}

.option:hover {
  border-color: #9ca3af;
}

.option:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.option:disabled:hover {
  border-color: #d1d5db;
}

.option.active {
  border-color: #2563eb;
  background: #eff6ff;
  color: #1d4ed8;
}

@media (max-height: 820px), (max-width: 768px) {
  .option-selector {
    gap: 4px;
  }

  .option {
    padding: 6px 8px;
  }
}
</style>

