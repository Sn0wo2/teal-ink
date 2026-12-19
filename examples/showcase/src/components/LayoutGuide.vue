<script setup lang="ts">
import { foundations, TiButton, TiTag } from "@teal-ink/vue"
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from "vue"
import { useI18n } from "vue-i18n"
import type en from "../assets/i18n/en.json"

const SPLIT_AT = 600

const spaceScale = [
  { step: 1, use: "micro" },
  { step: 2, use: "label" },
  { step: 3, use: "inset" },
  { step: 4, use: "field" },
  { step: 6, use: "card" },
  { step: 8, use: "section" },
  { step: 12, use: "chapter" },
] as const

const radiusShapes = [
  { key: "control", value: foundations.radiusControl },
  { key: "surface", value: foundations.radiusSurface },
  { key: "pill", value: foundations.radiusPill },
] as const

const { t, tm } = useI18n<{ message: typeof en }, "en" | "zh-CN">({ useScope: "global" })

const copy = computed(() => tm("showcase.layout"))

const rootEl = useTemplateRef<HTMLElement>("rootEl")
const stageEl = useTemplateRef<HTMLDivElement>("stageEl")
const outlineTrigger = useTemplateRef<HTMLButtonElement>("outlineTrigger")
const drawerClose = useTemplateRef<HTMLButtonElement>("drawerClose")
const drawerLayer = useTemplateRef<HTMLDivElement>("drawerLayer")
const notePage = useTemplateRef<HTMLDivElement>("notePage")

const hostWidth = ref(0)
const simWidth = ref(720)
const drawerOpen = ref(false)
const activeNote = ref(0)
let resizeObserver: ResizeObserver | undefined

const sliderMax = computed(() => {
  const width = Math.floor(hostWidth.value || 720)
  if (width <= 280) return 280
  return Math.floor(Math.min(960, width) / 4) * 4
})
const effectiveWidth = computed(() => {
  const available = Math.floor(hostWidth.value || simWidth.value)
  return Math.max(0, Math.min(simWidth.value, available))
})
const mode = computed<"split" | "drawer">(() => (effectiveWidth.value >= SPLIT_AT ? "split" : "drawer"))
const currentNote = computed(
  () =>
    copy.value.sim.notes[activeNote.value] ??
    copy.value.sim.notes[0] ?? { id: "", title: "", meta: "", body: [] },
)

async function toggleDrawer() {
  if (drawerOpen.value) return closeDrawer()
  drawerOpen.value = true
  await nextTick()
  drawerClose.value?.focus()
}

async function closeDrawer() {
  if (!drawerOpen.value) return
  drawerLayer.value?.setAttribute("inert", "")
  drawerOpen.value = false
  await nextTick()
  outlineTrigger.value?.focus()
}

async function selectNote(index: number) {
  if (activeNote.value !== index) {
    activeNote.value = index
    await nextTick()
    if (notePage.value) notePage.value.scrollTop = 0
  }
  if (mode.value === "drawer") await closeDrawer()
}

async function dismissDrawer(event: KeyboardEvent) {
  if (event.key !== "Escape" || !drawerOpen.value || !rootEl.value?.contains(document.activeElement)) return
  event.preventDefault()
  await closeDrawer()
}

watch(mode, async (next) => {
  const active = document.activeElement
  if (next === "drawer") {
    const side = rootEl.value?.querySelector(".outline--side")
    if (!side?.contains(active)) return
    await nextTick()
    outlineTrigger.value?.focus()
    return
  }
  if (!drawerOpen.value) return
  const focusWasInside = drawerLayer.value?.contains(active) ?? false
  drawerLayer.value?.setAttribute("inert", "")
  drawerOpen.value = false
  if (!focusWasInside) return
  await nextTick()
  rootEl.value?.querySelector<HTMLElement>('.outline--side [aria-current="true"]')?.focus()
})

watch(effectiveWidth, async () => {
  const page = notePage.value
  if (!page) return
  const max = page.scrollHeight - page.clientHeight
  const progress = max > 0 ? page.scrollTop / max : 0
  await nextTick()
  page.scrollTop = Math.max(0, page.scrollHeight - page.clientHeight) * progress
})

onMounted(() => {
  window.addEventListener("keydown", dismissDrawer)
  const stage = stageEl.value
  if (!stage || typeof ResizeObserver === "undefined") return
  resizeObserver = new ResizeObserver((entries) => {
    const entry = entries[0]
    if (!entry) return
    hostWidth.value = Math.floor(entry.contentRect.width)
    if (simWidth.value > sliderMax.value) simWidth.value = sliderMax.value
  })
  resizeObserver.observe(stage)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  resizeObserver = undefined
  window.removeEventListener("keydown", dismissDrawer)
})
</script>

<template>
  <section id="layout" ref="rootEl" class="section" aria-labelledby="layout-title">
    <header class="section__head">
      <h2 id="layout-title">{{ t("showcase.nav.layout") }}</h2>
      <p>{{ copy.intro }}</p>
    </header>

    <article class="rule">
      <h3>{{ t("showcase.guide.space.title") }}</h3>
      <p>{{ t("showcase.guide.space.text") }}</p>
      <div class="demo space-demo">
        <div class="demo__head">
          <span class="demo__label">{{ copy.demoLabel }} · {{ copy.space.label }}</span>
          <code class="space-base">{{ copy.space.base }}</code>
        </div>
        <ol class="space-scale">
          <li v-for="row in spaceScale" :key="row.step" class="space-row">
            <code>--ti-space-{{ row.step }}</code>
            <span class="space-track" aria-hidden="true">
              <span class="space-fill" :style="{ inlineSize: `${(row.step / 12) * 100}%` }" />
            </span>
            <span class="space-value">{{ row.step * 4 }} px</span>
            <span class="space-use">{{ copy.space.uses[row.use] }}</span>
          </li>
        </ol>
        <ul class="specs">
          <li v-for="spec in copy.space.specs" :key="spec">{{ spec }}</li>
        </ul>
      </div>
    </article>

    <article class="rule">
      <h3>{{ t("showcase.guide.adapt.title") }}</h3>
      <p>{{ t("showcase.guide.adapt.text") }}</p>
      <div class="demo simulator">
        <div class="demo__head">
          <span class="demo__label">{{ copy.demoLabel }} · {{ copy.sim.label }}</span>
        </div>
        <div class="simulator__bar">
          <label class="width-control" for="layout-width">
            <span class="width-control__label">{{ copy.sim.width }}</span>
            <input
              id="layout-width"
              v-model.number="simWidth"
              type="range"
              :min="280"
              :max="sliderMax"
              step="4"
              :disabled="sliderMax <= 280"
            />
            <output for="layout-width">{{ effectiveWidth }} px</output>
          </label>
          <TiButton variant="secondary" size="small" @click="simWidth = Math.min(720, sliderMax)">{{ copy.sim.reset }}</TiButton>
        </div>

        <div ref="stageEl" class="simulator__stage">
          <section
            class="device"
            :class="`device--${mode}`"
            :style="{ inlineSize: `${effectiveWidth}px` }"
            :aria-label="copy.sim.deviceLabel"
          >
            <header class="device__bar">
              <div class="device__brand">
                <span class="device__mark" aria-hidden="true" />
                <span class="device__name">{{ copy.sim.app }}</span>
              </div>
              <TiTag v-if="mode === 'split'" size="small" tone="accent">{{ copy.sim.beside }}</TiTag>
              <button
                v-else
                ref="outlineTrigger"
                type="button"
                class="outline-trigger"
                :aria-expanded="drawerOpen"
                :aria-controls="drawerOpen ? 'layout-note-outline' : undefined"
                @click="toggleDrawer"
              >
                <span class="outline-trigger__icon" aria-hidden="true"><i /><i /><i /></span>
                <span>{{ copy.sim.outline }}</span>
              </button>
            </header>

            <div class="device__body">
              <aside v-if="mode === 'split'" class="outline outline--side" :aria-label="copy.sim.outline">
                <div class="outline__head">
                  <span>{{ copy.sim.outline }}</span>
                  <span>{{ copy.sim.notes.length }}</span>
                </div>
                <nav :aria-label="copy.sim.outlineNav">
                  <button
                    v-for="(note, index) in copy.sim.notes"
                    :key="note.id"
                    type="button"
                    class="outline__item"
                    :aria-current="activeNote === index ? 'true' : undefined"
                    @click="selectNote(index)"
                  >
                    <span class="outline__num">{{ note.id }}</span>
                    <span>{{ note.title }}</span>
                  </button>
                </nav>
              </aside>

              <section ref="notePage" class="note-page" :aria-label="copy.sim.noteRegion">
                <div class="note-page__meta">
                  <span>{{ currentNote.meta }}</span>
                  <span>{{ currentNote.id }} / {{ copy.sim.notes.length }}</span>
                </div>
                <p class="note-page__title">{{ currentNote.title }}</p>
                <p v-for="paragraph in currentNote.body" :key="paragraph" class="note-page__text">
                  {{ paragraph }}
                </p>
              </section>

              <Transition name="drawer">
                <div
                  v-if="drawerOpen && mode === 'drawer'"
                  ref="drawerLayer"
                  class="drawer-layer"
                >
                  <button
                    type="button"
                    class="drawer__scrim"
                    tabindex="-1"
                    :aria-label="copy.sim.closeOutline"
                    @click="closeDrawer()"
                  />
                  <aside id="layout-note-outline" class="outline outline--drawer" :aria-label="copy.sim.outline">
                    <div class="outline__head">
                      <span>{{ copy.sim.outline }}</span>
                      <button
                        ref="drawerClose"
                        type="button"
                        class="icon-button"
                        :aria-label="copy.sim.closeOutline"
                        @click="closeDrawer()"
                      >
                        <span aria-hidden="true">×</span>
                      </button>
                    </div>
                    <nav :aria-label="copy.sim.outlineNav">
                      <button
                        v-for="(note, index) in copy.sim.notes"
                        :key="note.id"
                        type="button"
                        class="outline__item"
                        :aria-current="activeNote === index ? 'true' : undefined"
                        @click="selectNote(index)"
                      >
                        <span class="outline__num">{{ note.id }}</span>
                        <span>{{ note.title }}</span>
                      </button>
                    </nav>
                  </aside>
                </div>
              </Transition>
            </div>
          </section>
        </div>

        <p class="simulator__readout">
          <span class="simulator__dot" aria-hidden="true" />
          <span>{{ t(`showcase.layout.sim.${mode}Status`, { width: effectiveWidth }) }}</span>
        </p>
        <ul class="specs">
          <li v-for="spec in copy.sim.specs" :key="spec">{{ spec }}</li>
        </ul>
      </div>
    </article>

    <article class="rule">
      <h3>{{ copy.surfaces.title }}</h3>
      <p>{{ copy.surfaces.text }}</p>
      <div class="demo surfaces-demo">
        <div class="demo__head">
          <span class="demo__label">{{ copy.demoLabel }} · {{ copy.surfaces.label }}</span>
        </div>
        <div class="surfaces">
          <div class="surface surface--canvas">
            <div class="surface__label">
              <span>{{ t("showcase.colors.roles.canvas") }}</span>
              <code>--ti-color-canvas</code>
            </div>
            <div class="surface surface--surface">
              <div class="surface__label">
                <span>{{ t("showcase.colors.roles.surface") }}</span>
                <code>--ti-color-surface</code>
              </div>
              <div class="surface__note">
                <span class="surface__kicker">{{ copy.surfaces.kicker }}</span>
                <p class="surface__title">{{ copy.surfaces.noteTitle }}</p>
                <p class="surface__text">{{ copy.surfaces.noteText }}</p>
              </div>
              <div class="surface surface--raised">
                <div class="surface__label">
                  <span>{{ t("showcase.colors.roles.raised") }}</span>
                  <code>--ti-color-raised</code>
                </div>
                <div class="surface__menu">
                  <span class="surface__mark" aria-hidden="true" />
                  <div>
                    <p class="surface__menuTitle">{{ copy.surfaces.raisedTitle }}</p>
                    <p class="surface__menuText">{{ copy.surfaces.raisedText }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ul class="specs">
          <li v-for="spec in copy.surfaces.specs" :key="spec">{{ spec }}</li>
        </ul>
      </div>
    </article>

    <article class="rule">
      <h3>{{ copy.radii.title }}</h3>
      <p>{{ copy.radii.text }}</p>
      <div class="demo radii-demo">
        <div class="demo__head">
          <span class="demo__label">{{ copy.demoLabel }} · {{ copy.radii.label }}</span>
        </div>
        <div class="radii">
          <div class="radius-grid">
            <div v-for="shape in radiusShapes" :key="shape.key" class="radius-card">
              <div class="radius-card__stage" aria-hidden="true">
                <span class="radius-shape" :class="`radius-shape--${shape.key}`" />
              </div>
              <p class="radius-card__name">{{ copy.radii.names[shape.key] }}</p>
              <p class="radius-card__meta">
                <code>--ti-radius-{{ shape.key }}</code>
                <span>{{ shape.value }}</span>
              </p>
            </div>
          </div>
          <p class="radius-foot">
            <code>corner-shape: var(--ti-corner-shape)</code>
            <span>{{ copy.radii.note }}</span>
          </p>
        </div>
        <ul class="specs">
          <li v-for="spec in copy.radii.specs" :key="spec">{{ spec }}</li>
        </ul>
      </div>
    </article>
  </section>
</template>

<style scoped lang="scss">
.section {
  container-name: layout-guide;
  container-type: inline-size;
}
.demo {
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
.space-base {
  padding: 0.15em 0.65em;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-pill);
  background: var(--ti-color-raised);
  color: var(--ti-color-text-secondary);
  font: 400 var(--ti-font-size-caption) / 1.5 var(--ti-font-mono);
  white-space: nowrap;
}
.space-scale {
  display: grid;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--ti-color-border-subtle);
  list-style: none;
}
.space-row {
  display: grid;
  grid-template-areas: "token track value use";
  grid-template-columns: minmax(6.5rem, 0.8fr) minmax(5rem, 1.2fr) 3.25rem minmax(5.5rem, 1fr);
  align-items: center;
  gap: var(--ti-space-3);
  min-width: 0;
  padding-block: var(--ti-space-2);
  border-bottom: 1px solid var(--ti-color-border-subtle);

  > code {
    grid-area: token;
    font-size: var(--ti-font-size-caption);
    line-height: 1.5;
    white-space: nowrap;
  }
}
.space-track {
  grid-area: track;
  block-size: 0.5rem;
  min-inline-size: 0;
  overflow: hidden;
  border: 1px solid var(--ti-color-border-subtle);
  border-radius: var(--ti-radius-pill);
  background: var(--ti-color-canvas);
}
.space-fill {
  display: block;
  block-size: 100%;
  border-radius: inherit;
  background: var(--ti-color-accent-text);
}
.space-value {
  grid-area: value;
  color: var(--ti-color-text-secondary);
  font: 400 var(--ti-font-size-caption) / 1.5 var(--ti-font-mono);
  font-variant-numeric: tabular-nums;
  text-align: right;
  white-space: nowrap;
}
.space-use {
  grid-area: use;
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
  line-height: 1.45;
}
.simulator__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ti-space-3);
  min-width: 0;
}
.width-control {
  display: grid;
  grid-template-columns: auto minmax(5rem, 1fr) auto;
  align-items: center;
  gap: var(--ti-space-3);
  flex: 1 1 14rem;
  min-width: 0;
}
.width-control__label {
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
  white-space: nowrap;
}
.width-control input[type="range"] {
  inline-size: 100%;
  min-inline-size: 0;
  block-size: 44px;
  margin: 0;
  accent-color: var(--ti-color-accent-text);
  cursor: pointer;

  &:disabled {
    cursor: default;
    opacity: 0.55;
  }
}
.width-control output {
  min-inline-size: 4.5rem;
  color: var(--ti-color-text);
  font: 400 var(--ti-font-size-label) / 1.5 var(--ti-font-mono);
  font-variant-numeric: tabular-nums;
  text-align: right;
  white-space: nowrap;
}
.simulator__stage {
  display: grid;
  justify-items: center;
  min-width: 0;
  padding: var(--ti-space-4);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-surface);
}
.device {
  container-name: note-device;
  container-type: inline-size;

  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  max-inline-size: 100%;
  overflow: hidden;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-canvas);
}
.device__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ti-space-2);
  min-block-size: 48px;
  padding: var(--ti-space-1) var(--ti-space-2);
  border-bottom: 1px solid var(--ti-color-border);
  background: var(--ti-color-canvas);
}
.device__brand {
  display: flex;
  align-items: center;
  gap: 6px;
  min-inline-size: 0;
  font: 400 0.9375rem / 1.2 var(--ti-font-serif);
  white-space: nowrap;
}
.device__mark {
  flex: none;
  inline-size: 14px;
  block-size: 14px;
  border-radius: 5px 5px 5px 2px;
  background: var(--ti-palette-teal);
}
.device__name {
  overflow: hidden;
  text-overflow: ellipsis;
}
.device__bar :deep(.n-tag) { flex: none; }
.outline-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex: none;
  min-width: 44px;
  min-height: 44px;
  padding: 0 var(--ti-space-3);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-raised);
  color: var(--ti-color-text);
  font: 500 var(--ti-font-size-label) / 1.4 var(--ti-font-sans);
  cursor: pointer;

  &:hover { border-color: var(--ti-color-border-strong); }
  &:focus-visible {
    outline: 2px solid var(--ti-color-focus);
    outline-offset: 2px;
  }
}
.outline-trigger__icon {
  display: grid;
  gap: 2px;
  inline-size: 12px;

  i {
    display: block;
    block-size: 2px;
    border-radius: 1px;
    background: currentColor;
  }
}
.device__body {
  position: relative;
  display: grid;
  block-size: 286px;
  min-inline-size: 0;
  overflow: hidden;
}
.device--split .device__body { grid-template-columns: clamp(144px, 28%, 208px) minmax(0, 1fr); }
.device--drawer .device__body { grid-template-columns: minmax(0, 1fr); }
.outline {
  display: grid;
  align-content: start;
  gap: var(--ti-space-2);
  min-width: 0;
  overflow: auto;
}
.outline--side {
  padding: var(--ti-space-3) var(--ti-space-2);
  border-right: 1px solid var(--ti-color-border);
  background: var(--ti-color-surface);
}
.outline__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ti-space-2);
  min-block-size: 24px;
  padding-inline: var(--ti-space-2);
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-caption);
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 1.5;
}
.outline nav {
  display: grid;
  gap: 2px;
}
.outline__item {
  display: flex;
  align-items: flex-start;
  gap: var(--ti-space-2);
  inline-size: 100%;
  min-height: 44px;
  padding: var(--ti-space-2);
  border: 0;
  border-radius: var(--ti-radius-control);
  background: none;
  color: var(--ti-color-text);
  font: 500 var(--ti-font-size-label) / 1.45 var(--ti-font-sans);
  text-align: left;
  cursor: pointer;

  &:not([aria-current="true"]):hover { background: var(--ti-color-raised); }
  &[aria-current="true"] {
    background: var(--ti-color-selection);
    color: var(--ti-color-on-selection);
  }
  &:focus-visible {
    outline: 2px solid var(--ti-color-focus);
    outline-offset: 2px;
  }
}
.outline--drawer .outline__item:not([aria-current="true"]):hover { background: var(--ti-color-surface); }
.outline__num {
  flex: none;
  margin-top: 0.15em;
  color: inherit;
  font: 400 var(--ti-font-size-caption) / 1.4 var(--ti-font-mono);
  opacity: 0.72;
}
.note-page {
  min-inline-size: 0;
  overflow: auto;
  padding: var(--ti-space-5);
  background: var(--ti-color-canvas);
}
.note-page__meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 2px var(--ti-space-3);
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-caption);
  line-height: 1.5;
}
.note-page__title {
  margin-top: var(--ti-space-2);
  font: 400 1.375rem / 1.25 var(--ti-font-serif);
  color: var(--ti-color-text);
}
.note-page__text {
  margin-top: var(--ti-space-3);
  color: var(--ti-color-text);
  font-size: var(--ti-font-size-body);
  line-height: var(--ti-line-height-body);
}
.note-page__text + .note-page__text { margin-top: var(--ti-space-2); }
.drawer-layer {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  min-inline-size: 0;
}
.drawer__scrim {
  position: absolute;
  inset: 0;
  padding: 0;
  border: 0;
  background: color-mix(in srgb, var(--ti-color-text) 26%, transparent);
  cursor: pointer;
}
.outline--drawer {
  position: relative;
  z-index: 1;
  inline-size: min(14rem, 84%);
  max-inline-size: 100%;
  block-size: 100%;
  padding: var(--ti-space-2);
  border-right: 1px solid var(--ti-color-border);
  background: var(--ti-color-raised);
  box-shadow: var(--ti-shadow-floating);
}
.outline--drawer .outline__head {
  min-block-size: 44px;
  padding: 0 0 0 var(--ti-space-2);
}
.icon-button {
  display: inline-grid;
  place-items: center;
  flex: none;
  inline-size: 44px;
  block-size: 44px;
  padding: 0;
  border: 0;
  border-radius: var(--ti-radius-control);
  background: none;
  color: var(--ti-color-text);
  font: 400 1.25rem / 1 var(--ti-font-sans);
  cursor: pointer;

  &:hover { background: var(--ti-color-surface); }
  &:focus-visible {
    outline: 2px solid var(--ti-color-focus);
    outline-offset: 2px;
  }
}
.drawer-enter-active,
.drawer-leave-active { transition: opacity var(--ti-motion-duration) var(--ti-motion-easing); }
.drawer-enter-active .outline--drawer,
.drawer-leave-active .outline--drawer { transition: transform var(--ti-motion-duration) var(--ti-motion-easing); }
.drawer-enter-from,
.drawer-leave-to { opacity: 0; }
.drawer-enter-from .outline--drawer,
.drawer-leave-to .outline--drawer { transform: translateX(-12px); }
.simulator__readout {
  display: flex;
  align-items: flex-start;
  gap: var(--ti-space-2);
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
  line-height: 1.55;
}
.simulator__dot {
  flex: none;
  inline-size: 6px;
  block-size: 6px;
  margin-top: 0.5em;
  border-radius: 50%;
  background: var(--ti-color-accent-text);
}
.surfaces {
  display: grid;
  gap: var(--ti-space-3);
  min-width: 0;
}
.surface {
  display: grid;
  gap: var(--ti-space-3);
  min-width: 0;
  padding: var(--ti-space-4);
  border: 1px solid var(--ti-color-border);
  corner-shape: var(--ti-corner-shape);
}
.surface--canvas {
  border-radius: var(--ti-radius-control);
  background: var(--ti-color-canvas);
}
.surface--surface {
  border-radius: var(--ti-radius-surface);
  background: var(--ti-color-surface);
}
.surface--raised {
  inline-size: min(100%, 19rem);
  margin-inline-start: auto;
  border-radius: var(--ti-radius-control);
  background: var(--ti-color-raised);
  box-shadow: var(--ti-shadow-floating);
}
.surface__label {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 2px var(--ti-space-3);
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-caption);
  line-height: 1.5;

  span { font-weight: 600; }
  code {
    font: 400 var(--ti-font-size-caption) / 1.5 var(--ti-font-mono);
    overflow-wrap: anywhere;
  }
}
.surface__note {
  display: grid;
  gap: var(--ti-space-1);
  min-width: 0;
}
.surface__kicker {
  color: var(--ti-color-accent-text);
  font-size: var(--ti-font-size-caption);
  font-weight: 600;
  line-height: 1.5;
}
.surface__title {
  font: 400 1.25rem / 1.35 var(--ti-font-serif);
}
.surface__text {
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
  line-height: 1.6;
}
.surface__menu {
  display: flex;
  align-items: flex-start;
  gap: var(--ti-space-2);
  min-width: 0;
}
.surface__mark {
  flex: none;
  inline-size: 8px;
  block-size: 8px;
  margin-top: 0.45em;
  border-radius: 50%;
  background: var(--ti-color-accent-text);
}
.surface__menuTitle {
  font-size: var(--ti-font-size-label);
  font-weight: 600;
  line-height: 1.5;
}
.surface__menu .surface__menuText {
  margin-top: 2px;
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-caption);
  line-height: 1.5;
}
.radii {
  display: grid;
  gap: var(--ti-space-4);
  min-width: 0;
}
.radius-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--ti-space-3);
  min-width: 0;
}
.radius-card {
  display: grid;
  align-content: start;
  gap: var(--ti-space-1);
  min-width: 0;
}
.radius-card__stage {
  display: grid;
  place-items: center;
  min-inline-size: 0;
  min-block-size: 5.25rem;
  padding: var(--ti-space-3);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-canvas);
}
.radius-shape {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  max-inline-size: 100%;
}
.radius-shape--control {
  inline-size: 4.75rem;
  block-size: 2rem;
  justify-content: flex-start;
  padding-inline: 8px;
  border: 1px solid var(--ti-color-border-strong);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-raised);

  &::before {
    content: "";
    flex: none;
    inline-size: 1rem;
    block-size: 1rem;
    border: 1px solid var(--ti-color-border);
    border-radius: 50%;
    background: var(--ti-color-selection);
  }
  &::after {
    content: "";
    inline-size: 1.5rem;
    block-size: 0.375rem;
    border-radius: var(--ti-radius-pill);
    background: var(--ti-color-border-strong);
    opacity: 0.55;
  }
}
.radius-shape--surface {
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  inline-size: 5.25rem;
  block-size: 4rem;
  padding: 0.75rem 0.625rem;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-surface);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-surface);

  &::before {
    content: "";
    inline-size: 100%;
    block-size: 0.375rem;
    border-radius: var(--ti-radius-pill);
    background: var(--ti-color-border-strong);
    opacity: 0.5;
  }
  &::after {
    content: "";
    inline-size: 62%;
    block-size: 0.375rem;
    border-radius: var(--ti-radius-pill);
    background: var(--ti-color-border-strong);
    opacity: 0.32;
  }
}
.radius-shape--pill {
  inline-size: 4.75rem;
  block-size: 1.75rem;
  padding-inline: 0.75rem;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-pill);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-raised);

  &::before {
    content: "";
    inline-size: 0.5rem;
    block-size: 0.5rem;
    border-radius: 50%;
    background: var(--ti-color-accent-text);
  }
  &::after {
    content: "";
    inline-size: 1.75rem;
    block-size: 0.375rem;
    border-radius: var(--ti-radius-pill);
    background: var(--ti-color-border-strong);
    opacity: 0.55;
  }
}
.radius-card__name {
  margin-top: var(--ti-space-1);
  font-size: var(--ti-font-size-label);
  font-weight: 600;
  line-height: 1.4;
}
.radius-card__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 2px var(--ti-space-2);
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-caption);
  line-height: 1.5;

  code {
    font: 400 var(--ti-font-size-caption) / 1.5 var(--ti-font-mono);
    overflow-wrap: anywhere;
  }
  span {
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
}
.radius-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ti-space-2) var(--ti-space-3);
  padding-top: var(--ti-space-3);
  border-top: 1px solid var(--ti-color-border-subtle);
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
  line-height: 1.55;

  code {
    padding: 0.1em 0.4em;
    border: 1px solid var(--ti-color-border);
    border-radius: 0.35rem;
    background: var(--ti-color-raised);
    color: var(--ti-color-text);
    font: 400 var(--ti-font-size-caption) / 1.5 var(--ti-font-mono);
    overflow-wrap: anywhere;
  }
}
.specs {
  display: grid;
  gap: var(--ti-space-2);
  margin: 0;
  padding: var(--ti-space-3) 0 0;
  border-top: 1px solid var(--ti-color-border-subtle);
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
  line-height: 1.55;
  list-style: none;

  li {
    position: relative;
    padding-left: var(--ti-space-4);
  }
  li::before {
    content: "";
    position: absolute;
    top: 0.55em;
    left: 0;
    inline-size: 6px;
    block-size: 6px;
    border-radius: 50%;
    background: var(--ti-color-border-strong);
  }
}
@container layout-guide (max-width: 560px) {
  .space-row {
    grid-template-areas:
      "token value"
      "track track"
      "use use";
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 4px var(--ti-space-3);
  }
}
@container layout-guide (max-width: 520px) {
  .width-control {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--ti-space-1) var(--ti-space-3);
    flex-basis: 100%;
  }
  .width-control__label {
    grid-column: 1;
    grid-row: 1;
  }
  .width-control input[type="range"] {
    grid-column: 1 / -1;
    grid-row: 2;
  }
  .width-control output {
    grid-column: 2;
    grid-row: 1;
  }
  .radius-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .radius-card {
    grid-template-columns: 6.5rem minmax(0, 1fr);
    grid-template-rows: auto auto;
    align-items: center;
    column-gap: var(--ti-space-3);
  }
  .radius-card__stage {
    grid-row: 1 / span 2;
    padding: var(--ti-space-2);
  }
  .radius-card__name {
    align-self: end;
    margin-top: 0;
  }
  .radius-card__meta { align-self: start; }
}
@container layout-guide (max-width: 420px) {
  .demo {
    gap: var(--ti-space-3);
    padding: var(--ti-space-3);
  }
  .simulator__stage { padding: var(--ti-space-2); }
  .outline--side { padding-inline: var(--ti-space-1); }
  .surface {
    gap: var(--ti-space-2);
    padding: var(--ti-space-3);
  }
  .surface--raised { padding: var(--ti-space-3); }
}
@container note-device (max-width: 340px) {
  .device__body { block-size: 264px; }
  .note-page { padding: var(--ti-space-4); }
  .note-page__title { font-size: 1.25rem; }
}
@media (prefers-reduced-motion: reduce) {
  .drawer-enter-active,
  .drawer-leave-active,
  .drawer-enter-active .outline--drawer,
  .drawer-leave-active .outline--drawer { transition: none; }
  .drawer-enter-from,
  .drawer-leave-to { opacity: 1; }
  .drawer-enter-from .outline--drawer,
  .drawer-leave-to .outline--drawer { transform: none; }
}
</style>
