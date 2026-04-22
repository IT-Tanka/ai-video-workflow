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

**Tool used:** Cursor (powered by Claude)

**What I used it for:**
Before writing any code, I prepared a structured markdown guide (`vue-test-assignment-guide.md`) that defined the architecture, component breakdown, and contained step-by-step prompts for each part of the project. I referenced it in Cursor Chat via `@` during development. This let me work fast while keeping full control over every decision.

Specifically, Cursor helped with:
- scaffolding `useVideoWorkflow.js` — composable structure and async submit logic
- generating component boilerplate with correct `<script setup>` and v-model pattern
- keeping styles consistent across components

**What it helped speed up:**
Boilerplate and repetitive structure — props, emits, scoped styles. The overall development time was around 2 hours instead of 3–4.

**What I verified manually:**
- `prompt.trim()` is used in `isFormValid`, not just `prompt`
- `submitWorkflow` correctly resets to `'loading'` on every call, including after an error
- Button `:disabled` is bound to both `!isFormValid` and `status === 'loading'`
- Component props and emits API matches actual usage in `App.vue`
- No logic leaked into `App.vue` that belongs in the composable