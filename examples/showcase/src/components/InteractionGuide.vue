<script setup lang="ts">
import { TiButton, TiInput } from "@teal-ink/vue"
import { computed, nextTick, onBeforeUnmount, reactive, ref } from "vue"
import { useI18n } from "vue-i18n"
import type en from "../assets/i18n/en.json"

type FormState = "idle" | "editing" | "submitting" | "saved" | "discarded" | "invalid" | "rejected"
type NoteState = { id: number; archived: boolean; confirming: boolean }
type RecoveryLive =
  | { kind: "idle" }
  | { kind: "archived" | "restored" | "deleted"; id: number }
  | { kind: "restoredAll" }
type MotionLive = { kind: "idle" } | { kind: "chosen"; index: number } | { kind: "revealed" } | { kind: "hidden" }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TAKEN_EMAIL = "taken@teal-ink.me"

const { t, tm } = useI18n<{ message: typeof en }, "en" | "zh-CN">({ useScope: "global" })

const copy = computed(() => tm("showcase.interaction"))

const noteTitle = (id: number) => copy.value.recovery.notes[id - 1] ?? ""

const formEl = ref<HTMLFormElement>()
const saved = reactive({ name: "Lin Wei", email: "lin@teal-ink.me" })
const form = reactive({ ...saved })
const touched = reactive({ name: false, email: false })
const serverRejected = ref(false)
const formState = ref<FormState>("idle")
const submitting = computed(() => formState.value === "submitting")
let saveTimer: number | undefined

const nameError = computed(() => {
  if (!touched.name) return ""
  return form.name.trim() ? "" : copy.value.form.nameRequired
})

const emailError = computed(() => {
  if (serverRejected.value) return copy.value.form.emailTaken
  if (!touched.email) return ""
  const value = form.email.trim()
  if (!value) return copy.value.form.emailRequired
  return EMAIL_PATTERN.test(value) ? "" : copy.value.form.emailInvalid
})

const nameProps = computed(() =>
  nameError.value
    ? { status: "error" as const, "aria-describedby": "profile-name-error" }
    : { hint: copy.value.form.nameHint },
)

const emailProps = computed(() =>
  emailError.value
    ? { status: "error" as const, "aria-describedby": "profile-email-error" }
    : { hint: copy.value.form.emailHint },
)

const formStatus = computed(() => copy.value.form[formState.value])

function updateField(field: "name" | "email", value: string) {
  if (submitting.value) return
  form[field] = value
  if (field === "email") serverRejected.value = false
  formState.value = form.name === saved.name && form.email === saved.email ? "idle" : "editing"
}

async function saveProfile() {
  if (submitting.value) return
  touched.name = true
  touched.email = true
  if (nameError.value || emailError.value) {
    formState.value = "invalid"
    await nextTick()
    formEl.value?.querySelector<HTMLInputElement>(nameError.value ? "#profile-name" : "#profile-email")?.focus()
    return
  }
  serverRejected.value = false
  formState.value = "submitting"
  await new Promise<void>((resolve) => {
    saveTimer = window.setTimeout(resolve, 700)
  })
  saveTimer = undefined
  if (form.email.trim().toLowerCase() === TAKEN_EMAIL) {
    serverRejected.value = true
    formState.value = "rejected"
    await nextTick()
    formEl.value?.querySelector<HTMLElement>("#profile-email")?.focus()
    return
  }
  saved.name = form.name.trim()
  saved.email = form.email.trim()
  form.name = saved.name
  form.email = saved.email
  formState.value = "saved"
}

function discardDraft() {
  form.name = saved.name
  form.email = saved.email
  touched.name = false
  touched.email = false
  serverRejected.value = false
  formState.value = "discarded"
}

const notesEl = ref<HTMLUListElement>()
const emptyEl = ref<HTMLDivElement>()
const createNotes = (): NoteState[] => [
  { id: 1, archived: false, confirming: false },
  { id: 2, archived: false, confirming: false },
]
const notes = ref<NoteState[]>(createNotes())
const recoveryLive = ref<RecoveryLive>({ kind: "idle" })

const recoveryStatus = computed(() => {
  const r = copy.value.recovery
  const state = recoveryLive.value
  if (state.kind === "idle") return r.statusIdle
  if (state.kind === "restoredAll") return r.restoredAll
  const title = noteTitle(state.id)
  return t(`showcase.interaction.recovery.${state.kind}Msg`, { title })
})

function toggleArchive(note: NoteState) {
  note.archived = !note.archived
  recoveryLive.value = { kind: note.archived ? "archived" : "restored", id: note.id }
}

async function startDelete(note: NoteState) {
  note.confirming = true
  await nextTick()
  notesEl.value
    ?.querySelector<HTMLElement>(`[data-note="${note.id}"] [data-confirm-cancel]`)
    ?.focus()
}

async function cancelDelete(note: NoteState) {
  note.confirming = false
  await nextTick()
  notesEl.value
    ?.querySelector<HTMLElement>(`[data-note="${note.id}"] [data-delete-trigger]`)
    ?.focus()
}

async function confirmDelete(note: NoteState) {
  const index = notes.value.findIndex((item) => item.id === note.id)
  if (index < 0) return
  notes.value.splice(index, 1)
  recoveryLive.value = { kind: "deleted", id: note.id }
  await nextTick()
  const next = notes.value[Math.min(index, notes.value.length - 1)]
  if (next) {
    notesEl.value?.querySelector<HTMLElement>(`[data-note="${next.id}"] :is([data-row-action], [data-confirm-cancel])`)?.focus()
  } else {
    emptyEl.value?.querySelector<HTMLButtonElement>("button")?.focus()
  }
}

async function restoreNotes() {
  notes.value = createNotes()
  recoveryLive.value = { kind: "restoredAll" }
  await nextTick()
  notesEl.value?.querySelector<HTMLElement>("[data-row-action]")?.focus()
}

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
const prefersReduced = ref(motionQuery.matches)
const reduceDemo = ref(false)
const effectiveReduced = computed(() => prefersReduced.value || reduceDemo.value)
const choice = ref(0)
const noticeOpen = ref(false)
const motionLive = ref<MotionLive>({ kind: "idle" })

const motionStatus = computed(() => {
  const m = copy.value.motion
  const state = motionLive.value
  if (state.kind === "chosen") return t("showcase.interaction.motion.chosen", { option: m.options[state.index] })
  if (state.kind === "revealed") return m.revealed
  if (state.kind === "hidden") return m.hidden
  return m.statusIdle
})

function syncReducedPreference() {
  prefersReduced.value = motionQuery.matches
}

function chooseMotion(index: number) {
  choice.value = index
  motionLive.value = { kind: "chosen", index }
}

function toggleNotice() {
  noticeOpen.value = !noticeOpen.value
  motionLive.value = { kind: noticeOpen.value ? "revealed" : "hidden" }
}

motionQuery.addEventListener("change", syncReducedPreference)
onBeforeUnmount(() => {
  motionQuery.removeEventListener("change", syncReducedPreference)
  if (saveTimer !== undefined) window.clearTimeout(saveTimer)
})
</script>

<template>
  <section id="interaction" class="section" aria-labelledby="interaction-title">
    <header class="section__head">
      <h2 id="interaction-title">{{ t("showcase.nav.interaction") }}</h2>
      <p>{{ copy.intro }}</p>
    </header>

    <article class="rule">
      <h3>{{ t("showcase.guide.action.title") }}</h3>
      <p>{{ t("showcase.guide.action.text") }}</p>
      <form
        ref="formEl"
        class="demo form-demo"
        novalidate
        @submit.prevent="saveProfile"
      >
        <div class="demo__head">
          <span class="demo__label">{{ copy.demoLabel }} · {{ copy.form.label }}</span>
        </div>
        <p class="demo__tip">{{ copy.form.tip }}</p>
        <div class="form__fields" :aria-busy="submitting">
          <div class="field">
            <TiInput
              id="profile-name"
              :model-value="form.name"
              :label="copy.form.nameLabel"
              v-bind="nameProps"
              :readonly="submitting"
              aria-required="true"
              autocomplete="name"
              @update:model-value="updateField('name', $event)"
              @blur="touched.name = true"
            />
            <p v-if="nameError" id="profile-name-error" class="field-error">
              <span class="field-error__mark" aria-hidden="true">!</span>{{ nameError }}
            </p>
          </div>
          <div class="field">
            <TiInput
              id="profile-email"
              type="text"
              :model-value="form.email"
              :label="copy.form.emailLabel"
              v-bind="emailProps"
              :readonly="submitting"
              aria-required="true"
              autocomplete="email"
              @update:model-value="updateField('email', $event)"
              @blur="touched.email = true"
            />
            <p v-if="emailError" id="profile-email-error" class="field-error">
              <span class="field-error__mark" aria-hidden="true">!</span>{{ emailError }}
            </p>
          </div>
        </div>
        <div class="form__actions">
          <TiButton type="submit" variant="primary" :loading="submitting">{{ copy.form.save }}</TiButton>
          <TiButton variant="secondary" :disabled="submitting" @click="discardDraft">{{ copy.form.cancel }}</TiButton>
        </div>
        <p class="feedback" role="status" aria-live="polite" aria-atomic="true">{{ formStatus }}</p>
        <ul class="specs">
          <li v-for="spec in copy.form.specs" :key="spec">{{ spec }}</li>
        </ul>
      </form>
    </article>

    <article class="rule">
      <h3>{{ t("showcase.guide.recovery.title") }}</h3>
      <p>{{ t("showcase.guide.recovery.text") }}</p>
      <div class="demo recovery-demo">
        <div class="demo__head">
          <span class="demo__label">{{ copy.demoLabel }} · {{ copy.recovery.label }}</span>
        </div>
        <ul v-if="notes.length" ref="notesEl" class="notes" :aria-label="copy.recovery.label">
          <li
            v-for="note in notes"
            :key="note.id"
            class="note"
            :class="{ 'note--archived': note.archived }"
            :data-note="note.id"
          >
            <div class="note__head">
              <div class="note__body">
                <p :id="`note-title-${note.id}`" class="note__title">{{ noteTitle(note.id) }}</p>
                <p class="note__state" :class="{ 'note__state--archived': note.archived }">
                  <span class="note__mark" aria-hidden="true">{{ note.archived ? "✓" : "•" }}</span>
                  {{ note.archived ? copy.recovery.archived : copy.recovery.inbox }}
                </p>
              </div>
              <div v-if="!note.confirming" class="note__actions">
                <TiButton
                  data-row-action
                  :variant="note.archived ? 'secondary' : 'primary'"
                  :aria-describedby="`note-title-${note.id}`"
                  @click="toggleArchive(note)"
                >
                  {{ note.archived ? copy.recovery.undo : copy.recovery.archive }}
                </TiButton>
                <TiButton
                  data-delete-trigger
                  variant="text"
                  class="delete-trigger"
                  :aria-describedby="`note-title-${note.id}`"
                  @click="startDelete(note)"
                >
                  {{ copy.recovery.delete }}
                </TiButton>
              </div>
            </div>
            <fieldset
              v-if="note.confirming"
              class="confirm"
              :aria-label="copy.recovery.confirmGroup"
              :aria-describedby="`confirm-text-${note.id}`"
              @keydown.capture.esc.stop.prevent="cancelDelete(note)"
            >
              <p :id="`confirm-text-${note.id}`">{{ t("showcase.interaction.recovery.confirmText", { title: noteTitle(note.id) }) }}</p>
              <div class="confirm__actions">
                <TiButton
                  class="confirm__cancel"
                  data-confirm-cancel
                  variant="secondary"
                  @click="cancelDelete(note)"
                >
                  {{ copy.recovery.confirmCancel }}
                </TiButton>
                <button type="button" class="danger" @click="confirmDelete(note)">
                  {{ copy.recovery.confirmDelete }}
                </button>
              </div>
            </fieldset>
          </li>
        </ul>
        <div v-else ref="emptyEl" class="empty">
          <p>{{ copy.recovery.empty }}</p>
          <TiButton variant="primary" @click="restoreNotes">{{ copy.recovery.restore }}</TiButton>
        </div>
        <p class="feedback" role="status" aria-live="polite" aria-atomic="true">{{ recoveryStatus }}</p>
        <ul class="specs">
          <li v-for="spec in copy.recovery.specs" :key="spec">{{ spec }}</li>
        </ul>
      </div>
    </article>

    <article class="rule">
      <h3>{{ t("showcase.guide.motion.title") }}</h3>
      <p>{{ t("showcase.guide.motion.text") }}</p>
      <div class="demo motion-demo" :class="{ 'motion-demo--reduced': effectiveReduced }">
        <div class="demo__head">
          <span class="demo__label">{{ copy.demoLabel }} · {{ copy.motion.label }}</span>
          <label class="toggle" :class="{ 'toggle--locked': prefersReduced }">
            <input
              type="checkbox"
              :checked="effectiveReduced"
              :disabled="prefersReduced"
              @change="reduceDemo = !reduceDemo"
            />
            <span>{{ prefersReduced ? copy.motion.systemReduce : copy.motion.reduce }}</span>
          </label>
        </div>
        <fieldset class="segmented" :aria-label="copy.motion.groupLabel">
          <button
            v-for="(option, index) in copy.motion.options"
            :key="index"
            type="button"
            class="segment"
            :aria-pressed="choice === index"
            @click="chooseMotion(index)"
          >
            <span class="segment__mark" aria-hidden="true">{{ choice === index ? "✓" : "" }}</span>
            <span>{{ option }}</span>
          </button>
        </fieldset>
        <div class="motion-stage">
          <div class="motion-stage__head">
            <p>{{ copy.motion.stageLabel }}</p>
            <TiButton
              variant="secondary"
              :aria-expanded="noticeOpen"
              aria-controls="motion-notice"
              @click="toggleNotice"
            >
              {{ noticeOpen ? copy.motion.hide : copy.motion.show }}
            </TiButton>
          </div>
          <Transition name="notice" :css="!effectiveReduced">
            <p v-if="noticeOpen" id="motion-notice" class="notice">
              <span class="notice__mark" aria-hidden="true">✓</span>
              <span>{{ copy.motion.notice }}</span>
            </p>
          </Transition>
        </div>
        <div class="motion-demo__foot">
          <p class="motion-readout">
            <code>--ti-motion-duration</code>
            <span>{{ effectiveReduced ? copy.motion.reducedReadout : copy.motion.normalReadout }}</span>
          </p>
          <p class="feedback" role="status" aria-live="polite" aria-atomic="true">{{ motionStatus }}</p>
        </div>
        <ul class="specs">
          <li v-for="spec in copy.motion.specs" :key="spec">{{ spec }}</li>
        </ul>
      </div>
    </article>
  </section>
</template>

<style scoped lang="scss">
.demo {
  --demo-motion: var(--ti-motion-duration);

  display: grid;
  gap: var(--ti-space-4);
  min-width: 0;
  margin-top: var(--ti-space-5);
  padding: var(--ti-space-4);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-surface);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-surface);
  color: var(--ti-color-text);
  line-height: var(--ti-line-height-body);

  p, ul { margin: 0; }

  :deep(.n-button) {
    min-width: 44px;
    min-height: 44px;
  }
}
.demo__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--ti-space-2) var(--ti-space-4);
  min-width: 0;
}
.demo__label {
  color: var(--ti-color-text);
  font-size: var(--ti-font-size-label);
  font-weight: 600;
  letter-spacing: 0.02em;
}
.demo__tip {
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
  line-height: 1.55;
}
.field {
  display: grid;
  gap: var(--ti-space-1);
  min-width: 0;
}
.form__fields {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 11.5rem), 1fr));
  gap: var(--ti-space-4);
  align-items: start;
}
.form__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ti-space-3);
}
.field-error {
  display: flex;
  align-items: flex-start;
  gap: var(--ti-space-2);
  color: var(--ti-color-error);
  font-size: var(--ti-font-size-label);
  line-height: 1.5;
}
.field-error__mark {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 1.125rem;
  height: 1.125rem;
  margin-top: 0.1em;
  border: 1px solid currentColor;
  border-radius: 50%;
  font-size: 0.6875rem;
  font-weight: 700;
  line-height: 1;
}
.notes {
  display: grid;
  gap: var(--ti-space-3);
  padding: 0;
  list-style: none;
}
.note {
  display: grid;
  gap: var(--ti-space-3);
  min-width: 0;
  padding: var(--ti-space-3) var(--ti-space-4);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-raised);
  transition:
    background-color var(--demo-motion) var(--ti-motion-easing),
    border-color var(--demo-motion) var(--ti-motion-easing);
}
.note--archived { background: var(--ti-color-canvas); }
.note__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--ti-space-3);
  min-width: 0;
}
.note__body {
  display: grid;
  gap: var(--ti-space-1);
  min-width: 0;
}
.note__title {
  font-size: var(--ti-font-size-body);
  font-weight: 600;
  line-height: 1.5;
}
.note__state {
  display: inline-flex;
  align-items: center;
  gap: var(--ti-space-2);
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
  line-height: 1.4;
}
.note__mark { flex: none; }
.note__state--archived .note__mark { color: var(--ti-color-success); }
.note__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ti-space-2);
}
.delete-trigger {
  --n-text-color: var(--ti-color-error);
  --n-text-color-hover: var(--ti-color-error);
  --n-text-color-pressed: var(--ti-color-error);
  --n-text-color-focus: var(--ti-color-error);

  color: var(--ti-color-error);

  :deep(.n-button__content) { color: var(--ti-color-error); }
}
.confirm {
  display: grid;
  gap: var(--ti-space-3);
  min-inline-size: 0;
  margin: 0;
  padding: var(--ti-space-3) 0 0;
  border: 0;
  border-top: 1px solid var(--ti-color-border-subtle);
}
.confirm p {
  font-size: var(--ti-font-size-label);
  line-height: 1.55;
}
.confirm__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ti-space-2);
}
.danger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  padding: 0 var(--ti-space-4);
  border: 1px solid transparent;
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-error);
  color: var(--ti-color-canvas);
  font: 500 var(--ti-font-size-body) / var(--ti-line-height-control) var(--ti-font-sans);
  cursor: pointer;
  transition: filter var(--demo-motion) var(--ti-motion-easing);

  &:hover { filter: brightness(1.06); }
  &:active { filter: brightness(0.94); }
  &:focus-visible {
    outline: 2px solid var(--ti-color-focus);
    outline-offset: 2px;
  }
}
.empty {
  display: grid;
  justify-items: start;
  gap: var(--ti-space-3);
  padding: var(--ti-space-4);
  border: 1px dashed var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
  line-height: 1.55;
}
.toggle {
  display: inline-flex;
  align-items: center;
  gap: var(--ti-space-2);
  min-width: 44px;
  min-height: 44px;
  padding-inline: var(--ti-space-1);
  color: var(--ti-color-text);
  font-size: var(--ti-font-size-label);
  line-height: 1.4;
  cursor: pointer;

  input {
    width: 1.125rem;
    height: 1.125rem;
    margin: 0;
    accent-color: var(--ti-color-accent-text);
    cursor: inherit;

    &:focus-visible {
      outline: 2px solid var(--ti-color-focus);
      outline-offset: 2px;
    }
  }
}
.toggle--locked {
  color: var(--ti-color-text-secondary);
  cursor: default;
}
.segmented {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
  gap: var(--ti-space-2);
  min-inline-size: 0;
  margin: 0;
  padding: 0;
  border: 0;
}
.segment {
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  gap: var(--ti-space-2);
  min-width: 44px;
  min-height: 44px;
  padding: var(--ti-space-2) var(--ti-space-3);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-raised);
  color: var(--ti-color-text);
  font: 500 var(--ti-font-size-label) / 1.4 var(--ti-font-sans);
  text-align: left;
  cursor: pointer;
  transition:
    background-color var(--demo-motion) var(--ti-motion-easing),
    border-color var(--demo-motion) var(--ti-motion-easing),
    color var(--demo-motion) var(--ti-motion-easing);

  &:hover { border-color: var(--ti-color-border-strong); }
  &[aria-pressed="true"] {
    border-color: var(--ti-color-accent-text);
    background: var(--ti-color-selection);
    color: var(--ti-color-on-selection);
  }
  &:focus-visible {
    outline: 2px solid var(--ti-color-focus);
    outline-offset: 2px;
  }
}
.segment__mark {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 1.125rem;
  height: 1.125rem;
  border: 1px solid currentColor;
  border-radius: 0.3rem;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1;
}
.motion-demo--reduced { --demo-motion: 0ms; }
.motion-stage {
  display: grid;
  gap: var(--ti-space-3);
  min-width: 0;
  padding: var(--ti-space-3) var(--ti-space-4);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-raised);
}
.motion-stage__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--ti-space-3);

  p {
    flex: 1 1 10rem;
    min-width: 0;
    color: var(--ti-color-text-secondary);
    font-size: var(--ti-font-size-label);
    line-height: 1.55;
  }
}
.notice {
  display: flex;
  align-items: flex-start;
  gap: var(--ti-space-2);
  padding: var(--ti-space-3);
  border: 1px solid var(--ti-color-border-subtle);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-surface);
  font-size: var(--ti-font-size-label);
  line-height: 1.55;
}
.notice__mark {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 1.125rem;
  height: 1.125rem;
  margin-top: 0.1em;
  border-radius: 50%;
  background: var(--ti-color-success);
  color: var(--ti-color-canvas);
  font-size: 0.6875rem;
  font-weight: 700;
  line-height: 1;
}
.notice-enter-active,
.notice-leave-active {
  transition:
    opacity var(--demo-motion) var(--ti-motion-easing),
    transform var(--demo-motion) var(--ti-motion-easing);
}
.notice-enter-from,
.notice-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
.motion-demo--reduced {
  .notice-enter-active,
  .notice-leave-active { transition: none; }
  .notice-enter-from,
  .notice-leave-to {
    opacity: 1;
    transform: none;
  }
}
.motion-demo__foot {
  display: grid;
  gap: var(--ti-space-2);
}
.motion-readout {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--ti-space-1) var(--ti-space-2);
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
  line-height: 1.5;

  code {
    padding: 0.1em 0.35em;
    border: 1px solid var(--ti-color-border);
    border-radius: 0.35rem;
    background: var(--ti-color-raised);
    color: var(--ti-color-text);
    font: 400 var(--ti-font-size-caption) / 1.5 var(--ti-font-mono);
    overflow-wrap: anywhere;
  }
}
.feedback {
  display: flex;
  align-items: flex-start;
  gap: var(--ti-space-2);
  min-height: 1.5em;
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
  line-height: 1.5;

  &::before {
    content: "";
    flex: none;
    width: 6px;
    height: 6px;
    margin-top: 0.45em;
    border-radius: 50%;
    background: var(--ti-color-accent-text);
  }
}
.specs {
  display: grid;
  gap: var(--ti-space-2);
  padding: var(--ti-space-3) 0 0;
  border-top: 1px solid var(--ti-color-border-subtle);
  list-style: none;
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
  line-height: 1.55;

  li {
    position: relative;
    padding-left: var(--ti-space-4);
  }
  li::before {
    content: "";
    position: absolute;
    top: 0.55em;
    left: 0;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--ti-color-border-strong);
  }
}
@media (max-width: 360px) {
  .demo { padding: var(--ti-space-3); }
  .note { padding: var(--ti-space-3); }
  .motion-stage { padding: var(--ti-space-3); }
}
@media (prefers-reduced-motion: reduce) {
  .demo { --demo-motion: 0ms; }
  .notice-enter-active,
  .notice-leave-active { transition: none; }
  .notice-enter-from,
  .notice-leave-to {
    opacity: 1;
    transform: none;
  }
}
</style>
