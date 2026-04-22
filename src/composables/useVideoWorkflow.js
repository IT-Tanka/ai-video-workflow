import { computed, ref, watch } from 'vue'

export default function useVideoWorkflow() {
  const selectedWorkflow = ref(null)
  const selectedAspectRatio = ref(null)
  const selectedDuration = ref(null)
  const prompt = ref('')
  const status = ref('idle')

  const isFormValid = computed(() => {
    return (
      selectedWorkflow.value !== null &&
      selectedAspectRatio.value !== null &&
      selectedDuration.value !== null &&
      prompt.value.trim() !== ''
    )
  })

  watch([selectedWorkflow, selectedAspectRatio, selectedDuration, prompt], () => {
    if (status.value === 'success' || status.value === 'error') {
      status.value = 'idle'
    }
  })

  async function submitWorkflow() {
    status.value = 'loading'

    try {
      await new Promise((resolve, reject) => {
        const delayMs = 1000 + Math.floor(Math.random() * 1001)

        setTimeout(() => {
          if (Math.random() > 0.5) resolve()
          else reject(new Error('Simulated workflow submission failure'))
        }, delayMs)
      })

      status.value = 'success'
    } catch (err) {
      status.value = 'error'
    }
  }

  return {
    selectedWorkflow,
    selectedAspectRatio,
    selectedDuration,
    prompt,
    status,
    isFormValid,
    submitWorkflow,
  }
}

