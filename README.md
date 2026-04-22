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
