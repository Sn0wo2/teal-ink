<script lang="tsx">
import { foundations, TiButton, TiTag } from "@teal-ink/vue"
import {
	Transition,
	defineComponent,
	computed,
	nextTick,
	onBeforeUnmount,
	onMounted,
	ref,
	useTemplateRef,
	watch,
} from "vue"
import { useI18n } from "vue-i18n"

import type en from "../assets/i18n/en.json"

export default defineComponent(() => {
	const glass = ref(true)
	const rightLight = ref(false)
	const tint = ref(0)
	const papers = ["var(--ti-color-accent)", "#e3b677", "#83addb", "#b5a0d4"]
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
		return Math.min(simWidth.value, available)
	})
	const mode = computed(() => (effectiveWidth.value >= SPLIT_AT ? "split" : "drawer"))
	const currentNote = computed(
		() =>
			copy.value.sim.notes[activeNote.value] ??
			copy.value.sim.notes[0] ?? { id: "", title: "", meta: "", body: [] },
	)

	const outline = () => (
		<nav aria-label={copy.value.sim.outlineNav}>
			{copy.value.sim.notes.map((note, index) => (
				<button
					key={note.id}
					type="button"
					class="outline__item ti-light"
					aria-current={activeNote.value === index ? "true" : undefined}
					onClick={() => selectNote(index)}
				>
					<span class="outline__num">{note.id}</span>
					<span>{note.title}</span>
				</button>
			))}
		</nav>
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

	onBeforeUnmount(() => resizeObserver?.disconnect())
	return () => (
		<section
			id="layout"
			ref="rootEl"
			onKeydown={(event) => {
				if (event.key === "Escape" && drawerOpen.value) {
					event.preventDefault()
					void closeDrawer()
				}
			}}
			class="section"
			aria-labelledby="layout-title"
		>
			<header class="section__head">
				<h2 id="layout-title">{t("showcase.nav.layout")}</h2>
				<p>{copy.value.intro}</p>
			</header>
			<article class="rule">
				<h3>{t("showcase.guide.space.title")}</h3>
				<p>{t("showcase.guide.space.text")}</p>
				<div class="demo space-demo">
					<div class="demo__head">
						<span class="demo__label">{copy.value.space.label}</span>
						<code class="space-base">{copy.value.space.base}</code>
					</div>
					<ol class="space-scale">
						{spaceScale.map((row) => (
							<li key={row.step} class="space-row">
								<code>
									{"--ti-space-"}
									{row.step}
								</code>
								<span class="space-track" aria-hidden="true">
									<span class="space-fill" style={{ inlineSize: `${(row.step / 12) * 100}%` }} />
								</span>
								<span class="space-value">
									{row.step * 4}
									{" px"}
								</span>
								<span class="space-use">{copy.value.space.uses[row.use]}</span>
							</li>
						))}
					</ol>
					<details>
						<summary>{t("showcase.checks")}</summary>
						<ul class="specs">
							{copy.value.space.specs.map((spec) => (
								<li key={spec}>{spec}</li>
							))}
						</ul>
					</details>
				</div>
			</article>
			<article class="rule">
				<h3>{t("showcase.guide.adapt.title")}</h3>
				<p>{t("showcase.guide.adapt.text")}</p>
				<div class="demo simulator">
					<div class="demo__head">
						<span class="demo__label">{copy.value.sim.label}</span>
					</div>
					<div class="simulator__bar">
						<label class="width-control" for="layout-width">
							<span class="width-control__label">{copy.value.sim.width}</span>
							<input
								id="layout-width"
								v-model_number={simWidth.value}
								type="range"
								min={280}
								max={sliderMax.value}
								step="4"
								disabled={sliderMax.value <= 280}
							/>
							<output for="layout-width">
								{effectiveWidth.value}
								{" px"}
							</output>
						</label>
						<TiButton
							variant="secondary"
							size="small"
							onClick={() => {
								simWidth.value = Math.min(720, sliderMax.value)
							}}
						>
							{copy.value.sim.reset}
						</TiButton>
					</div>
					<div ref="stageEl" class="simulator__stage">
						<section
							class={["device", `device--${mode.value}`]}
							style={{ inlineSize: `${effectiveWidth.value}px` }}
							aria-label={copy.value.sim.deviceLabel}
						>
							<header class="device__bar">
								<div class="device__brand">
									<span class="device__mark" aria-hidden="true" />
									<span class="device__name">{copy.value.sim.app}</span>
								</div>
								{mode.value === "split" ? (
									<TiTag size="small" tone="accent">
										{copy.value.sim.beside}
									</TiTag>
								) : (
									<button
										ref="outlineTrigger"
										type="button"
										class="outline-trigger ti-light"
										aria-expanded={drawerOpen.value}
										aria-controls={drawerOpen.value ? "layout-note-outline" : undefined}
										onClick={toggleDrawer}
									>
										<span class="outline-trigger__icon" aria-hidden="true">
											<i />
											<i />
											<i />
										</span>
										<span>{copy.value.sim.outline}</span>
									</button>
								)}
							</header>
							<div class="device__body">
								{mode.value === "split" ? (
									<aside class="outline outline--side" aria-label={copy.value.sim.outline}>
										<div class="outline__head">
											<span>{copy.value.sim.outline}</span>
											<span>{copy.value.sim.notes.length}</span>
										</div>
										{outline()}
									</aside>
								) : null}
								<section ref="notePage" class="note-page" aria-label={copy.value.sim.noteRegion}>
									<div class="note-page__meta">
										<span>{currentNote.value.meta}</span>
										<span>
											{currentNote.value.id}
											{" / "}
											{copy.value.sim.notes.length}
										</span>
									</div>
									<p class="note-page__title">{currentNote.value.title}</p>
									{currentNote.value.body.map((paragraph) => (
										<p key={paragraph} class="note-page__text">
											{paragraph}
										</p>
									))}
								</section>
								<Transition name="drawer">
									{drawerOpen.value && mode.value === "drawer" ? (
										<div ref="drawerLayer" class="drawer-layer">
											<button
												type="button"
												class="drawer__scrim"
												tabindex="-1"
												aria-label={copy.value.sim.closeOutline}
												onClick={closeDrawer}
											/>
											<aside
												id="layout-note-outline"
												class="outline outline--drawer ti-glass"
												aria-label={copy.value.sim.outline}
											>
												<div class="outline__head">
													<span>{copy.value.sim.outline}</span>
													<button
														ref="drawerClose"
														type="button"
														class="icon-button"
														aria-label={copy.value.sim.closeOutline}
														onClick={closeDrawer}
													>
														<span aria-hidden="true">{"×"}</span>
													</button>
												</div>
												{outline()}
											</aside>
										</div>
									) : null}
								</Transition>
							</div>
						</section>
					</div>
					<p class="simulator__readout">
						<span class="simulator__dot" aria-hidden="true" />
						<span>{t(`showcase.layout.sim.${mode.value}Status`, { width: effectiveWidth.value })}</span>
					</p>
					<details>
						<summary>{t("showcase.checks")}</summary>
						<ul class="specs">
							{copy.value.sim.specs.map((spec) => (
								<li key={spec}>{spec}</li>
							))}
						</ul>
					</details>
				</div>
			</article>
			<article class="rule">
				<h3>{copy.value.surfaces.title}</h3>
				<p>{copy.value.surfaces.text}</p>
				<dl class="surfaces">
					{["canvas", "surface", "raised"].map((role) => (
						<div key={role}>
							<dt>
								<span style={{ backgroundColor: "var(--ti-color-" + role + ")" }} />
								{t("showcase.colors.roles." + role)}
							</dt>
							<dd>
								<code>{"--ti-color-" + role}</code>
							</dd>
						</div>
					))}
				</dl>
				<div class="demo light-stage">
					<div class="demo__head">
						<strong class="demo__label">{copy.value.surfaces.material}</strong>
						<div class="light-actions">
							<TiButton onClick={() => (glass.value = !glass.value)}>
								{glass.value ? copy.value.surfaces.solid : copy.value.surfaces.frost}
							</TiButton>
							<TiButton disabled={!glass.value} onClick={() => (rightLight.value = !rightLight.value)}>
								{copy.value.surfaces.flip}
							</TiButton>
						</div>
					</div>
					<div class="papers" role="group" aria-label={copy.value.surfaces.paper}>
						{papers.map((color, i) => (
							<button
								key={color}
								class="ti-light"
								type="button"
								aria-pressed={tint.value === i}
								onClick={() => (tint.value = i)}
							>
								<span style={{ backgroundColor: color }} aria-hidden="true">
									{tint.value === i ? "✓" : ""}
								</span>
								{copy.value.surfaces.tints[i]}
							</button>
						))}
					</div>
					<div class="covers" style={{ "--paper": papers[tint.value] }}>
						<div
							class={["receipt", { "ti-glass": glass.value }]}
							style={rightLight.value ? { "--ti-glass-light": "240deg" } : undefined}
						>
							<strong>{copy.value.surfaces.saved}</strong>
							<p>{copy.value.surfaces.sample}</p>
						</div>
					</div>
					<ul class="specs">
						{copy.value.surfaces.specs.map((spec) => (
							<li key={spec}>{spec}</li>
						))}
					</ul>
				</div>
			</article>
			<article class="rule">
				<h3>{copy.value.radii.title}</h3>
				<p>{copy.value.radii.text}</p>
				<div class="demo radii-demo">
					<div class="demo__head">
						<span class="demo__label">{copy.value.radii.label}</span>
					</div>
					<div class="radii">
						<div class="radius-grid">
							{radiusShapes.map((shape) => (
								<div key={shape.key} class="radius-card">
									<div class="radius-card__stage" aria-hidden="true">
										<span class={["radius-shape", `radius-shape--${shape.key}`]} />
									</div>
									<p class="radius-card__name">{copy.value.radii.names[shape.key]}</p>
									<p class="radius-card__meta">
										<code>
											{"--ti-radius-"}
											{shape.key}
										</code>
										<span>{shape.value}</span>
									</p>
								</div>
							))}
						</div>
					</div>
					<details>
						<summary>{t("showcase.checks")}</summary>
						<ul class="specs">
							{copy.value.radii.specs.map((spec) => (
								<li key={spec}>{spec}</li>
							))}
						</ul>
					</details>
				</div>
			</article>
		</section>
	)
})
</script>

<style scoped lang="stylus">
.section
	container-name: layout-guide
	container-type: inline-size

.demo
	display: grid
	gap: var(--ti-space-4)

.space-base
	padding: 0.15em 0.65em
	border-radius: var(--ti-radius-pill)
	background: var(--ti-color-raised)
	color: var(--ti-color-text-secondary)
	font: unquote("400 var(--ti-font-size-caption) / 1.5 var(--ti-font-mono)")
	white-space: nowrap

.space-scale
	display: grid
	margin: 0
	padding: 0
	border-top: 1px solid var(--ti-color-border-subtle)
	list-style: none

.space-row
	display: grid
	grid-template-areas: "token track value use"
	grid-template-columns: minmax(6.5rem, 0.8fr) minmax(5rem, 1.2fr) 3.25rem minmax(5.5rem, 1fr)
	align-items: center
	gap: var(--ti-space-3)
	min-width: 0
	padding-block: var(--ti-space-2)
	border-bottom: 1px solid var(--ti-color-border-subtle)
	> code
		grid-area: token
		font-size: var(--ti-font-size-caption)
		line-height: 1.5
		white-space: nowrap

.space-track
	grid-area: track
	block-size: 0.5rem
	min-inline-size: 0
	overflow: hidden
	border: 1px solid var(--ti-color-border-subtle)
	border-radius: var(--ti-radius-pill)
	background: var(--ti-color-canvas)

.space-fill
	display: block
	block-size: 100%
	border-radius: inherit
	background: var(--ti-color-accent-text)

.space-value
	grid-area: value
	color: var(--ti-color-text-secondary)
	font: unquote("400 var(--ti-font-size-caption) / 1.5 var(--ti-font-mono)")
	font-variant-numeric: tabular-nums
	text-align: right
	white-space: nowrap

.space-use
	grid-area: use
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.45

.simulator__bar
	display: flex
	flex-wrap: wrap
	align-items: center
	gap: var(--ti-space-3)
	min-width: 0

.width-control
	display: grid
	grid-template-columns: auto minmax(5rem, 1fr) auto
	align-items: center
	gap: var(--ti-space-3)
	flex: 1 1 14rem
	min-width: 0

.width-control__label
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	white-space: nowrap

.width-control input[type="range"]
	inline-size: 100%
	min-inline-size: 0
	block-size: 44px
	margin: 0
	accent-color: var(--ti-color-accent-text)
	cursor: pointer
	&:disabled
		cursor: default
		opacity: 0.55

.width-control output
	min-inline-size: 4.5rem
	color: var(--ti-color-text)
	font: unquote("400 var(--ti-font-size-label) / 1.5 var(--ti-font-mono)")
	font-variant-numeric: tabular-nums
	text-align: right
	white-space: nowrap

.simulator__stage
	display: grid
	justify-items: center
	min-width: 0
	padding: var(--ti-space-4)
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-surface)

.device
	container-name: note-device
	container-type: inline-size
	display: flex
	flex-direction: column
	min-inline-size: 0
	max-inline-size: 100%
	overflow: hidden
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-canvas)

.device__bar
	display: flex
	align-items: center
	justify-content: space-between
	gap: var(--ti-space-2)
	min-block-size: 48px
	padding: var(--ti-space-1) var(--ti-space-2)
	border-bottom: 1px solid var(--ti-color-border)
	background: var(--ti-color-canvas)

.device__brand
	display: flex
	align-items: center
	gap: 6px
	min-inline-size: 0
	font: unquote("400 0.9375rem / 1.2 var(--ti-font-serif)")
	white-space: nowrap

.device__mark
	flex: none
	inline-size: 14px
	block-size: 14px
	border-radius: 5px 5px 5px 2px
	background: var(--ti-palette-teal)

.device__name
	overflow: hidden
	text-overflow: ellipsis

.device__bar :deep(.n-tag)
	flex: none

.outline-trigger
	display: inline-flex
	align-items: center
	justify-content: center
	gap: 6px
	flex: none
	min-width: 44px
	min-height: 44px
	padding: 0 var(--ti-space-3)
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-raised)
	color: var(--ti-color-text)
	font: unquote("500 var(--ti-font-size-label) / 1.4 var(--ti-font-sans)")
	cursor: pointer
	&:hover
		border-color: var(--ti-color-border-strong)
	&:focus-visible
		outline: 2px solid var(--ti-color-focus)
		outline-offset: 2px

.outline-trigger__icon
	display: grid
	gap: 2px
	inline-size: 12px
	i
		display: block
		block-size: 2px
		border-radius: 1px
		background: currentColor

.device__body
	position: relative
	display: grid
	block-size: 286px
	min-inline-size: 0
	overflow: hidden

.device--split .device__body
	grid-template-columns: unquote("clamp(144px, 28%, 208px) minmax(0, 1fr)")

.device--drawer .device__body
	grid-template-columns: minmax(0, 1fr)

.outline
	display: grid
	align-content: start
	gap: var(--ti-space-2)
	min-width: 0
	overflow: auto

.outline--side
	padding: var(--ti-space-3) var(--ti-space-2)
	border-right: 1px solid var(--ti-color-border)
	background: var(--ti-color-surface)

.outline__head
	display: flex
	align-items: center
	justify-content: space-between
	gap: var(--ti-space-2)
	min-block-size: 24px
	padding-inline: var(--ti-space-2)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-caption)
	font-weight: 600
	letter-spacing: 0.04em
	line-height: 1.5

.outline nav
	display: grid
	gap: 2px

.outline__item
	display: flex
	align-items: flex-start
	gap: var(--ti-space-2)
	inline-size: 100%
	min-height: 44px
	padding: var(--ti-space-2)
	border: 0
	border-radius: var(--ti-radius-control)
	background: none
	color: var(--ti-color-text)
	font: unquote("500 var(--ti-font-size-label) / 1.45 var(--ti-font-sans)")
	text-align: left
	cursor: pointer
	&:not([aria-current="true"]):hover
		background: var(--ti-color-raised)
	&[aria-current="true"]
		background: var(--ti-color-selection)
		color: var(--ti-color-on-selection)
	&:focus-visible
		outline: 2px solid var(--ti-color-focus)
		outline-offset: 2px

.outline--drawer .outline__item:not([aria-current="true"]):hover
	background: var(--ti-color-surface)

.outline__num
	flex: none
	margin-top: 0.15em
	color: inherit
	font: unquote("400 var(--ti-font-size-caption) / 1.4 var(--ti-font-mono)")
	opacity: 0.72

.note-page
	min-inline-size: 0
	overflow: auto
	padding: var(--ti-space-5)
	background: var(--ti-color-canvas)

.note-page__meta
	display: flex
	flex-wrap: wrap
	justify-content: space-between
	gap: 2px var(--ti-space-3)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-caption)
	line-height: 1.5

.note-page__title
	margin-top: var(--ti-space-2)
	font: unquote("400 1.375rem / 1.25 var(--ti-font-serif)")
	color: var(--ti-color-text)

.note-page__text
	margin-top: var(--ti-space-3)
	color: var(--ti-color-text)
	font-size: var(--ti-font-size-body)
	line-height: var(--ti-line-height-body)

.note-page__text + .note-page__text
	margin-top: var(--ti-space-2)

.drawer-layer
	position: absolute
	inset: 0
	z-index: 2
	display: flex
	min-inline-size: 0

.drawer__scrim
	position: absolute
	inset: 0
	padding: 0
	border: 0
	background: unquote("color-mix(in srgb, var(--ti-color-text) 26%, transparent)")
	cursor: pointer

.outline--drawer
	position: relative
	z-index: 1
	inline-size: unquote("min(14rem, 84%)")
	max-inline-size: 100%
	block-size: 100%
	padding: var(--ti-space-2)
	border-right: 1px solid var(--ti-color-border)
	background: var(--ti-color-raised)
	box-shadow: var(--ti-shadow-floating)

.outline--drawer .outline__head
	min-block-size: 44px
	padding: 0 0 0 var(--ti-space-2)

.icon-button
	display: inline-grid
	place-items: center
	flex: none
	inline-size: 44px
	block-size: 44px
	padding: 0
	border: 0
	border-radius: var(--ti-radius-control)
	background: none
	color: var(--ti-color-text)
	font: unquote("400 1.25rem / 1 var(--ti-font-sans)")
	cursor: pointer
	&:hover
		background: var(--ti-color-surface)
	&:focus-visible
		outline: 2px solid var(--ti-color-focus)
		outline-offset: 2px

.drawer-enter-active, .drawer-leave-active
	transition: opacity var(--ti-motion-duration) var(--ti-motion-easing)

.drawer-enter-active .outline--drawer, .drawer-leave-active .outline--drawer
	transition: transform var(--ti-motion-duration) var(--ti-motion-easing)

.drawer-leave-active, .drawer-leave-active .outline--drawer
	transition-timing-function: var(--ti-motion-exit)

.drawer-enter-from, .drawer-leave-to
	opacity: 0

.drawer-enter-from .outline--drawer, .drawer-leave-to .outline--drawer
	transform: translateX(-12px)

.simulator__readout
	display: flex
	align-items: flex-start
	gap: var(--ti-space-2)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.55

.simulator__dot
	flex: none
	inline-size: 6px
	block-size: 6px
	margin-top: 0.5em
	border-radius: 50%
	background: var(--ti-color-accent-text)

.surfaces
	display: grid
	grid-template-columns: unquote("repeat(auto-fit, minmax(min(100%, 13rem), 1fr))")
	gap: var(--ti-space-4)
	padding-top: var(--ti-space-6)
	dt
		display: flex
		align-items: center
		gap: var(--ti-space-2)
		font-weight: 550
	span
		width: 18px
		height: 18px
		border-radius: 50%
		box-shadow: 0 1px 4px var(--ti-color-border)
	dd
		color: var(--ti-color-text-secondary)
		font-size: var(--ti-font-size-label)

.light-actions
	display: flex
	flex-wrap: wrap
	gap: var(--ti-space-2)

.papers
	display: flex
	flex-wrap: wrap
	gap: var(--ti-space-2)
	button
		display: inline-flex
		align-items: center
		gap: var(--ti-space-2)
		min-height: 44px
		padding-inline: var(--ti-space-3)
		color: inherit
		background: none
		border: 0
		border-radius: var(--ti-radius-pill)
		font: inherit
		cursor: pointer
		&[aria-pressed=true]
			background: var(--ti-color-raised)
	span
		width: 22px
		height: 22px
		display: grid
		place-items: center
		border-radius: 50%
		color: var(--ti-palette-ink)

.covers
	position: relative
	isolation: isolate
	overflow: hidden
	padding: var(--ti-space-16) var(--ti-space-3)
	background: var(--ti-color-selection)
	border-radius: var(--ti-radius-surface)
	&::before, &::after
		content: ""
		position: absolute
		z-index: -1
		top: 12%
		left: 18%
		width: 45%
		height: 125%
		border-radius: var(--ti-radius-control)
		background: var(--ti-color-support)
		transform: rotate(-12deg)
		box-shadow: var(--ti-shadow-floating)
	&::after
		left: 40%
		top: 18%
		transform: rotate(9deg)
		background: linear-gradient(to right, transparent 9%, var(--ti-color-on-accent) 9% 10%, transparent 10%), var(--paper)
.receipt
	display: grid
	gap: var(--ti-space-2)
	width: unquote("min(100%, 19rem)")
	margin: auto
	padding: var(--ti-space-5)
	border-radius: var(--ti-radius-surface)
	background: var(--ti-color-raised)
	box-shadow: var(--ti-shadow-floating)

.radii
	display: grid
	gap: var(--ti-space-4)
	min-width: 0

.radius-grid
	display: grid
	grid-template-columns: repeat(3, minmax(0, 1fr))
	gap: var(--ti-space-3)
	min-width: 0

.radius-card
	display: grid
	align-content: start
	gap: var(--ti-space-1)
	min-width: 0

.radius-card__stage
	display: grid
	place-items: center
	min-inline-size: 0
	min-block-size: 5.25rem
	padding: var(--ti-space-3)
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-canvas)

.radius-shape
	position: relative
	display: flex
	align-items: center
	justify-content: center
	gap: 6px
	max-inline-size: 100%

.radius-shape--control
	inline-size: 4.75rem
	block-size: 2rem
	justify-content: flex-start
	padding-inline: 8px
	border: 1px solid var(--ti-color-border-strong)
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-raised)
	&::before
		content: ""
		flex: none
		inline-size: 1rem
		block-size: 1rem
		border: 1px solid var(--ti-color-border)
		border-radius: 50%
		background: var(--ti-color-selection)
	&::after
		content: ""
		inline-size: 1.5rem
		block-size: 0.375rem
		border-radius: var(--ti-radius-pill)
		background: var(--ti-color-border-strong)
		opacity: 0.55

.radius-shape--surface
	flex-direction: column
	align-items: flex-start
	gap: 6px
	inline-size: 5.25rem
	block-size: 4rem
	padding: 0.75rem 0.625rem
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-surface)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-surface)
	&::before
		content: ""
		inline-size: 100%
		block-size: 0.375rem
		border-radius: var(--ti-radius-pill)
		background: var(--ti-color-border-strong)
		opacity: 0.5
	&::after
		content: ""
		inline-size: 62%
		block-size: 0.375rem
		border-radius: var(--ti-radius-pill)
		background: var(--ti-color-border-strong)
		opacity: 0.32

.radius-shape--pill
	inline-size: 4.75rem
	block-size: 1.75rem
	padding-inline: 0.75rem
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-pill)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-raised)
	&::before
		content: ""
		inline-size: 0.5rem
		block-size: 0.5rem
		border-radius: 50%
		background: var(--ti-color-accent-text)
	&::after
		content: ""
		inline-size: 1.75rem
		block-size: 0.375rem
		border-radius: var(--ti-radius-pill)
		background: var(--ti-color-border-strong)
		opacity: 0.55

.radius-card__name
	margin-top: var(--ti-space-1)
	font-size: var(--ti-font-size-label)
	font-weight: 600
	line-height: 1.4

.radius-card__meta
	display: flex
	flex-wrap: wrap
	align-items: baseline
	justify-content: space-between
	gap: 2px var(--ti-space-2)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-caption)
	line-height: 1.5
	code
		font: unquote("400 var(--ti-font-size-caption) / 1.5 var(--ti-font-mono)")
		overflow-wrap: anywhere
	span
		font-variant-numeric: tabular-nums
		white-space: nowrap

.specs
	display: grid
	gap: var(--ti-space-2)
	margin: 0
	padding: var(--ti-space-3) 0 0
	border-top: 1px solid var(--ti-color-border-subtle)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.55
	list-style: none
	li
		position: relative
		padding-left: var(--ti-space-4)
	li::before
		content: ""
		position: absolute
		top: 0.55em
		left: 0
		inline-size: 6px
		block-size: 6px
		border-radius: 50%
		background: var(--ti-color-border-strong)

@container layout-guide (max-width: 560px)
	.space-row
		grid-template-areas: "token value" "track track" "use use"
		grid-template-columns: minmax(0, 1fr) auto
		gap: 4px var(--ti-space-3)

@container layout-guide (max-width: 520px)
	.width-control
		grid-template-columns: minmax(0, 1fr) auto
		gap: var(--ti-space-1)
		flex-basis: 100%
	.width-control__label
		grid-column: 1
		grid-row: 1
	.width-control input[type="range"]
		grid-column: unquote("1 / -1")
		grid-row: 2
	.width-control output
		grid-column: 2
		grid-row: 1
	.radius-grid
		grid-template-columns: minmax(0, 1fr)
	.radius-card
		grid-template-columns: 6.5rem minmax(0, 1fr)
		grid-template-rows: auto auto
		align-items: center
		column-gap: var(--ti-space-3)
	.radius-card__stage
		grid-row: unquote("1 / span 2")
		padding: var(--ti-space-2)
	.radius-card__name
		align-self: end
		margin-top: 0
	.radius-card__meta
		align-self: start

@container layout-guide (max-width: 420px)
	.demo
		gap: var(--ti-space-3)
		padding: var(--ti-space-3)
	.simulator__stage
		padding: var(--ti-space-2)
	.outline--side
		padding-inline: var(--ti-space-1)

@container note-device (max-width: 340px)
	.device__body
		block-size: 264px
	.note-page
		padding: var(--ti-space-4)
	.note-page__title
		font-size: 1.25rem

@media (prefers-reduced-motion: reduce)
	.drawer-enter-active, .drawer-leave-active, .drawer-enter-active .outline--drawer, .drawer-leave-active .outline--drawer
		transition: none
	.drawer-enter-from, .drawer-leave-to
		opacity: 1
	.drawer-enter-from .outline--drawer, .drawer-leave-to .outline--drawer
		transform: none
</style>
