<script setup>
import OptionSelector from './components/OptionSelector.vue'
import PromptInput from './components/PromptInput.vue'
import StatusMessage from './components/StatusMessage.vue'
import SummaryPanel from './components/SummaryPanel.vue'
import useVideoWorkflow from './composables/useVideoWorkflow.js'

const {
  selectedWorkflow,
  selectedAspectRatio,
  selectedDuration,
  prompt,
  status,
  isFormValid,
  submitWorkflow,
} = useVideoWorkflow()
</script>

<template>
  <main class="page">
    <h1 class="heading">AI Video Workflow Starter</h1>

    <OptionSelector
      v-model="selectedWorkflow"
      label="Workflow"
      :options="['Beat Sync', 'UGC Video', 'Generate Video']"
      :disabled="status === 'loading'"
    />

    <OptionSelector
      v-model="selectedAspectRatio"
      label="Aspect Ratio"
      :options="['9:16', '16:9', '1:1']"
      :disabled="status === 'loading'"
    />

    <OptionSelector
      v-model="selectedDuration"
      label="Duration"
      :options="['Short', 'Medium', 'Long']"
      :disabled="status === 'loading'"
    />

    <PromptInput v-model="prompt" :disabled="status === 'loading'" />

    <SummaryPanel
      :workflow="selectedWorkflow"
      :aspect-ratio="selectedAspectRatio"
      :duration="selectedDuration"
      :prompt="prompt"
    />

    <button
      class="submit"
      type="button"
      :disabled="!isFormValid || status === 'loading'"
      @click="submitWorkflow"
    >
      Start generation
    </button>

    <div class="status-slot">
      <StatusMessage :status="status" />
    </div>
  </main>
</template>

<style scoped>
.page {
  max-width: 640px;
  margin: 0 auto;
  padding: 32px 16px;
  min-height: 100vh;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.heading {
  margin: 0;
  font-size: 28px;
  letter-spacing: -0.02em;
  color: #111827;
}

.submit {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #2563eb;
  background: #2563eb;
  color: white;
  border-radius: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s;
}

.submit:hover:not(:disabled) {
  background: #1d4ed8;
  border-color: #1d4ed8;
}

.submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.status-slot {
  min-height: 52px;
}

@media (max-height: 820px), (max-width: 768px) {
  .page {
    padding: 16px 16px;
    gap: 12px;
  }

  .heading {
    font-size: 22px;
  }

  .submit {
    padding: 9px 12px;
  }

  .status-slot {
    min-height: 44px;
  }
}
</style>
