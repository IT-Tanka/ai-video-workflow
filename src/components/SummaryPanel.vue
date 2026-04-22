<script setup>
defineProps({
  workflow: {
    type: String,
    default: null,
  },
  aspectRatio: {
    type: String,
    default: null,
  },
  duration: {
    type: String,
    default: null,
  },
  prompt: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <section class="panel">
    <div class="title">Summary</div>

    <div class="rows">
      <div class="row">
        <div class="key">Workflow</div>
        <div class="value">{{ workflow || '—' }}</div>
      </div>

      <div class="row">
        <div class="key">Aspect Ratio</div>
        <div class="value">{{ aspectRatio || '—' }}</div>
      </div>

      <div class="row">
        <div class="key">Duration</div>
        <div class="value">{{ duration || '—' }}</div>
      </div>

      <div class="row">
        <div class="key">Prompt</div>
        <div class="value prompt">{{ prompt.trim() || '—' }}</div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.panel {
  border: 1px solid #e5e7eb;
  background: #f9fafb;
  border-radius: 14px;
  padding: 16px;
}

.title {
  font-size: 14px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 12px;
}

.rows {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.row {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 12px;
  align-items: start;
}

.key {
  font-size: 12px;
  color: #6b7280;
}

.value {
  font-size: 14px;
  font-weight: 600;
  color: #111827;
}

.value.prompt {
  white-space: pre-wrap;
  word-break: break-word;
  font-weight: 500;
  max-height: 120px;
  overflow: auto;
  padding-right: 6px;
}

@media (max-height: 820px), (max-width: 768px) {
  .panel {
    padding: 10px;
  }

  .title {
    margin-bottom: 6px;
  }

  .rows {
    gap: 6px;
  }

  .row {
    grid-template-columns: 96px 1fr;
    gap: 8px;
  }

  .value.prompt {
    max-height: 80px;
  }
}
</style>

