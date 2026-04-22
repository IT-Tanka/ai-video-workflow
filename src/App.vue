<script setup>
import { nextTick, ref, watch } from 'vue'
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

const statusAnchorEl = ref(null)

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function smoothScrollToY(targetY, durationMs = 550) {
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) {
    window.scrollTo(0, targetY)
    return
  }

  const startY = window.scrollY || window.pageYOffset
  const delta = targetY - startY
  const start = performance.now()

  function step(now) {
    const elapsed = now - start
    const t = Math.min(1, elapsed / durationMs)
    const y = startY + delta * easeInOutCubic(t)
    window.scrollTo(0, y)
    if (t < 1) requestAnimationFrame(step)
  }

  requestAnimationFrame(step)
}

watch(
  status,
  async (next) => {
    if (next === 'idle') return
    await nextTick()
    const compact = window.matchMedia?.('(max-height: 820px), (max-width: 768px)').matches
    if (compact) return
    const el = statusAnchorEl.value
    if (!el) return
    const rect = el.getBoundingClientRect()
    const margin = 12
    const fullyVisible = rect.top >= margin && rect.bottom <= window.innerHeight - margin
    if (fullyVisible) return
    const y = window.scrollY + rect.top - margin
    smoothScrollToY(y, 650)
  },
  { flush: 'post' }
)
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

    <div ref="statusAnchorEl" />
    <StatusMessage :status="status" />
  </main>
</template>

<style scoped>
.page {
  max-width: 640px;
  margin: 0 auto;
  padding: 32px 16px;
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
}
</style>
