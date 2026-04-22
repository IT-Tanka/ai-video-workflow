<script setup>
defineProps({
  status: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <Transition name="fade">
    <div v-if="status !== 'idle'" class="wrap">
      <div v-if="status === 'loading'" class="loading">
        <span class="spinner" aria-hidden="true" />
        <span>Generating your video...</span>
      </div>

      <div v-else-if="status === 'success'" class="success">
        Your video workflow has started successfully!
      </div>

      <div v-else-if="status === 'error'" class="error">
        Something went wrong. Please try again.
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.wrap {
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  background: #ffffff;
}

.loading {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #374151;
}

.spinner {
  width: 18px;
  height: 18px;
  border-radius: 999px;
  border: 2px solid rgba(17, 24, 39, 0.2);
  border-top-color: rgba(17, 24, 39, 0.7);
  animation: spin 0.9s linear infinite;
}

.success {
  color: #16a34a;
  font-weight: 600;
}

.error {
  color: #dc2626;
  font-weight: 600;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (max-height: 820px), (max-width: 768px) {
  .wrap {
    padding: 8px 10px;
  }

  .loading {
    gap: 8px;
  }

  .wrap,
  .loading,
  .success,
  .error {
    font-size: 13px;
  }
}
</style>

