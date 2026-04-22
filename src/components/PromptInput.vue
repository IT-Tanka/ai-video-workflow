<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue'])

function onInput(e) {
  if (props.disabled) return
  emit('update:modelValue', e.target.value)
}
</script>

<template>
  <div class="prompt-input">
    <label class="label">Prompt / Description</label>

    <textarea
      class="textarea"
      :value="modelValue"
      :disabled="disabled"
      @input="onInput"
      placeholder="Describe the video you want to generate..."
    />

    <div class="counter">{{ modelValue.length }}</div>
  </div>
</template>

<style scoped>
.prompt-input {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.label {
  font-size: 14px;
  font-weight: 600;
  color: #111827;
}

.textarea {
  box-sizing: border-box;
  width: 100%;
  min-height: 120px;
  resize: vertical;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  font: inherit;
  line-height: 1.4;
}

.textarea:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

.textarea:disabled {
  background: #f9fafb;
  color: #6b7280;
  cursor: not-allowed;
}

.textarea:disabled:focus {
  box-shadow: none;
  border-color: #d1d5db;
}

.counter {
  font-size: 12px;
  color: #6b7280;
  align-self: flex-end;
}

@media (max-height: 820px), (max-width: 768px) {
  .prompt-input {
    gap: 4px;
  }

  .textarea {
    min-height: 80px;
    padding: 7px 9px;
  }
}
</style>

