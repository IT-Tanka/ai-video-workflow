# AI Video Workflow Starter — Cursor Project Guide

## How to use this file in Cursor

Reference this file in any Cursor Chat message with `@vue-test-assignment-guide.md`.

Example messages to Cursor:
- `@vue-test-assignment-guide.md execute Step 2`
- `@vue-test-assignment-guide.md execute Step 4, follow all architecture rules`
- `@vue-test-assignment-guide.md I finished Step 3, now do Step 4`

Go through steps sequentially. After each step — read the generated code yourself before continuing.

---

## Project Context (Cursor must always follow this)

- Framework: Vue 3, Composition API, `<script setup>` syntax
- No TypeScript, no Pinia, no Router
- All reactive state lives in one composable: `src/composables/useVideoWorkflow.js`
- Components use v-model pattern: `defineProps({ modelValue })` + `defineEmits(['update:modelValue'])`
- `prompt` validation must use `.trim()` — spaces are not valid input
- Button is disabled when `!isFormValid` OR `status === 'loading'`
- Status values: `'idle' | 'loading' | 'success' | 'error'`

---

## Final File Structure

```
src/
├── components/
│   ├── OptionSelector.vue       ← universal reusable selector
│   ├── PromptInput.vue
│   ├── SummaryPanel.vue
│   └── StatusMessage.vue
├── composables/
│   └── useVideoWorkflow.js
├── App.vue
└── main.js
```

---

## Step 1 — Project Init (run in terminal, not Cursor)

```bash
npm create vue@latest ai-video-workflow
# choose: No TypeScript, No Router, No Pinia, No Tests, No ESLint
cd ai-video-workflow
npm install
```

Open the project folder in Cursor. Then start from Step 2.

---

## Step 2 — Composable: useVideoWorkflow.js

**Say to Cursor:** `@vue-test-assignment-guide.md execute Step 2`

**Cursor must do:**

Create file `src/composables/useVideoWorkflow.js`.

The composable must contain:

```
Reactive state (all via ref):
- selectedWorkflow: null
- selectedAspectRatio: null
- selectedDuration: null
- prompt: ''
- status: 'idle'

Computed:
- isFormValid — true only when:
  selectedWorkflow !== null
  AND selectedAspectRatio !== null
  AND selectedDuration !== null
  AND prompt.trim() !== ''

Async function submitWorkflow():
  1. set status = 'loading'
  2. await a Promise that resolves after random delay 1000–2000ms
  3. inside the Promise: Math.random() > 0.5 → resolve, else reject
  4. on resolve: status = 'success'
  5. on reject: status = 'error'
  Use try/catch, not .then/.catch

Export: { selectedWorkflow, selectedAspectRatio, selectedDuration, prompt, status, isFormValid, submitWorkflow }
```

**After generation — check manually:**
- Is `prompt.trim()` used in `isFormValid`, not just `prompt`?
- Does `submitWorkflow` set status to `'loading'` at the very start every time?
- Is `try/catch` used correctly around the async call?

---

## Step 3 — Universal OptionSelector.vue

**Say to Cursor:** `@vue-test-assignment-guide.md execute Step 3`

**Cursor must do:**

Create `src/components/OptionSelector.vue`.

All three selectors (Workflow, AspectRatio, Duration) share this one component — not separate files.

```
Props:
- modelValue: String | null
- options: Array of Strings
- label: String

Emits:
- update:modelValue

Template:
- Display label above the options
- Render each option as a clickable element (button or div)
- Active state (modelValue === option): visually distinct — border, background, or color change
- On click: emit('update:modelValue', option)

Styles (scoped):
- options displayed in a row (flex, gap: 8px)
- each option: padding, border, cursor pointer, border-radius
- active option: clearly different from inactive
- smooth transition on state change (transition: all 0.15s)
```

---

## Step 4 — PromptInput.vue

**Say to Cursor:** `@vue-test-assignment-guide.md execute Step 4`

**Cursor must do:**

Create `src/components/PromptInput.vue`.

```
Props:
- modelValue: String

Emits:
- update:modelValue

Template:
- Label: "Prompt / Description"
- Textarea bound via :value="modelValue" and @input="emit('update:modelValue', $event.target.value)"
- min-height: 120px
- resize: vertical
- Character counter below textarea showing modelValue.length

Styles (scoped):
- full width
- consistent border and padding with other components
```

---

## Step 5 — SummaryPanel.vue

**Say to Cursor:** `@vue-test-assignment-guide.md execute Step 5`

**Cursor must do:**

Create `src/components/SummaryPanel.vue`.

```
Props:
- workflow: String | null
- aspectRatio: String | null
- duration: String | null
- prompt: String

Template:
- Always visible (not hidden when fields are empty)
- Title: "Summary"
- Four rows:
  Workflow: {{ workflow || '—' }}
  Aspect Ratio: {{ aspectRatio || '—' }}
  Duration: {{ duration || '—' }}
  Prompt: {{ prompt.trim() || '—' }}
- Key-value layout: label is muted/smaller, value is prominent

Styles (scoped):
- subtle background (e.g. light grey) or bordered box
- padding: 16px
- clear visual separation from the form above it
```

---

## Step 6 — StatusMessage.vue

**Say to Cursor:** `@vue-test-assignment-guide.md execute Step 6`

**Cursor must do:**

Create `src/components/StatusMessage.vue`.

```
Props:
- status: String ('idle' | 'loading' | 'success' | 'error')

Template:
- 'idle': render nothing (v-if="status !== 'idle'")
- 'loading': animated indicator + text "Generating your video..."
  Use CSS animation only — no external libraries
- 'success': green message "Your video workflow has started successfully!"
- 'error': red message "Something went wrong. Please try again."

Styles (scoped):
- success: green color (#16a34a or similar)
- error: red color (#dc2626 or similar)
- loading: neutral, pulsing animation or spinner via CSS
- add a subtle fade-in transition
```

---

## Step 7 — App.vue (final assembly)

**Say to Cursor:** `@vue-test-assignment-guide.md execute Step 7`

**Cursor must do:**

Rewrite `src/App.vue` completely.

```
Imports:
- useVideoWorkflow from composables
- OptionSelector, PromptInput, SummaryPanel, StatusMessage from components

In <script setup>:
const { selectedWorkflow, selectedAspectRatio, selectedDuration, prompt, status, isFormValid, submitWorkflow } = useVideoWorkflow()

Layout (top to bottom, in this order):
1. Page heading: "AI Video Workflow Starter"

2. OptionSelector:
   label="Workflow"
   :options="['Beat Sync', 'UGC Video', 'Generate Video']"
   v-model="selectedWorkflow"

3. OptionSelector:
   label="Aspect Ratio"
   :options="['9:16', '16:9', '1:1']"
   v-model="selectedAspectRatio"

4. OptionSelector:
   label="Duration"
   :options="['Short', 'Medium', 'Long']"
   v-model="selectedDuration"

5. PromptInput v-model="prompt"

6. SummaryPanel with all four values as props

7. Button "Start generation":
   :disabled="!isFormValid || status === 'loading'"
   @click="submitWorkflow"

8. StatusMessage :status="status"

Global layout styles:
- max-width: 640px, centered with margin: 0 auto
- padding: 32px 16px
- font: system-ui or clean sans-serif
- display: flex, flex-direction: column, gap: 28px
- button disabled style: opacity 0.5, cursor not-allowed
- responsive: readable on mobile screens
```

**After generation — check manually:**
- Is every field from the composable correctly destructured in `<script setup>`?
- Is the button `:disabled` bound dynamically — not hardcoded?
- Are all 8 sections present in the template in the correct order?

---

## Step 8 — README.md

**Say to Cursor:** `@vue-test-assignment-guide.md execute Step 8`

**Cursor must do:**

Create `README.md` in the project root with exactly this content and structure:

```markdown
# AI Video Workflow Starter

## Launch

npm install
npm run dev

Open http://localhost:5173

---

## Technical Decisions

**State management**
All reactive state is centralized in `src/composables/useVideoWorkflow.js`.
This separates business logic from the UI layer and makes the composable independently testable.

**Component architecture**
Three selectors (Workflow, Aspect Ratio, Duration) share one universal `OptionSelector.vue`
that accepts `options`, `label`, and `modelValue` props — avoiding duplication and demonstrating
awareness of reusability patterns.

**Validation**
The form is valid only when all fields are selected and the prompt is non-empty after `.trim()`.
The submit button is additionally locked during loading to prevent double submission.

**What I would add if the project grew**
- Extract options arrays to `src/constants/workflowOptions.js`
- Add Pinia if state needs to be shared across multiple screens
- Add Vitest unit tests for `useVideoWorkflow` — especially `isFormValid` edge cases and mocked timers for `submitWorkflow`
- Consider splitting `OptionSelector` into a base component + wrapper with slot for label

**Edge cases considered**
- Whitespace-only prompt does not pass validation (`.trim()` check)
- Button locked during loading — prevents double submit
- Error state resets correctly: next click restarts from `'loading'`

---

## AI Tools

Used Cursor (Claude) to:
- scaffold the composable with async submit logic
- generate component boilerplate with correct v-model pattern
- draft README structure

Verified manually:
- `prompt.trim()` validation logic in `isFormValid`
- Status transitions: idle → loading → success/error
- Button disabled conditions
- Component props and emits API design
```

---

## Pre-Submission Checklist

Go through this yourself before sending the assignment:

- [ ] `npm run dev` starts without errors in the terminal
- [ ] Button is disabled when any selector is not chosen
- [ ] Button is disabled when prompt is empty or contains only spaces
- [ ] Button is disabled during loading (try clicking twice fast)
- [ ] After clicking Start: loading state is visible for ~1–2 seconds
- [ ] Success or error message appears after loading ends
- [ ] Clicking Start again after error: loading appears again (not stuck)
- [ ] Summary always shows all four rows, with `—` for empty fields
- [ ] No `console.log` left anywhere in the code
- [ ] README.md is present with all four required sections
- [ ] Logic is in the composable, not scattered in App.vue
