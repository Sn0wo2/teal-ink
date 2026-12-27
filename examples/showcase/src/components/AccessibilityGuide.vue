<script lang="tsx">
import { TiButton, TiInput, TiTag, useTiTheme } from "@teal-ink/vue"
import { colorGroups, type TiTheme, themes } from "@teal-ink/vue/tokens"
import { ColorSpace, contrastWCAG21, sRGB } from "colorjs.io/fn"
import { defineComponent, computed, nextTick, ref, useTemplateRef, watch } from "vue"
import { useI18n } from "vue-i18n"

import type en from "../assets/i18n/en.json"

export default defineComponent(() => {
	ColorSpace.register(sRGB)
	const { t, tm } = useI18n<{ message: typeof en }, "en" | "zh-CN">({ useScope: "global" })
	const { theme } = useTiTheme()

	const copy = computed(() => tm("showcase.accessibility"))

	type ThemeToken = keyof typeof themes.light

	const opaquePattern = /^#[0-9a-f]{6}$/i
	const calcMode = ref<TiTheme>(theme.value)

	watch(theme, (value) => {
		calcMode.value = value
	})

	const tokenGroups = Object.entries(colorGroups).map(([key, tokens]) => {
		return {
			key,
			tokens: tokens.filter(
				(token) => opaquePattern.test(themes.light[token]) && opaquePattern.test(themes.dark[token]),
			),
		}
	})

	const pairDefs = [
		{ key: "body", fg: "text", bg: "canvas" },
		{ key: "secondary", fg: "textSecondary", bg: "surface" },
		{ key: "primary", fg: "onAccent", bg: "accent" },
		{ key: "accent", fg: "accentText", bg: "canvas" },
		{ key: "focus", fg: "focus", bg: "canvas" },
		{ key: "error", fg: "error", bg: "canvas" },
	] as const satisfies readonly {
		key: keyof typeof en.showcase.accessibility.pairNames
		fg: ThemeToken
		bg: ThemeToken
	}[]

	const foreground = ref<ThemeToken>("text")
	const background = ref<ThemeToken>("canvas")
	const foregroundHex = computed(() => themes[calcMode.value][foreground.value])
	const backgroundHex = computed(() => themes[calcMode.value][background.value])

	const ratio = computed(() => contrastWCAG21(foregroundHex.value, backgroundHex.value))
	const ratioText = computed(() => ratio.value.toFixed(2))
	const normalPass = computed(() => ratio.value >= 4.5)
	const largePass = computed(() => ratio.value >= 3)

	function applyPair(pair: (typeof pairDefs)[number]) {
		foreground.value = pair.fg
		background.value = pair.bg
	}

	function isActivePair(pair: (typeof pairDefs)[number]) {
		return foreground.value === pair.fg && background.value === pair.bg
	}

	function swapTokens() {
		;[foreground.value, background.value] = [background.value, foreground.value]
	}

	const zoom = ref(1)

	const focusDialog = useTemplateRef<HTMLDialogElement>("focusDialog")
	const focusCancel = useTemplateRef<HTMLButtonElement>("focusCancel")
	const focusOpener = useTemplateRef<HTMLElement>("focusOpener")
	const dialogOpen = ref(false)

	function openFocusDialog() {
		const dialog = focusDialog.value
		if (!dialog || dialog.open) return
		dialog.showModal()
		dialogOpen.value = true
		void nextTick().then(() => focusCancel.value?.focus())
	}

	function closeFocusDialog() {
		dialogOpen.value = false
		focusDialog.value?.close()
	}

	function restoreFocus() {
		dialogOpen.value = false
		focusOpener.value?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true })
	}

	const tabKeys = ["trigger", "inside", "return"] as const
	const activeTab = ref(0)
	const tablist = useTemplateRef<HTMLElement>("tablist")

	function focusTab(index: number) {
		activeTab.value = index
		void nextTick().then(() => {
			tablist.value?.querySelectorAll("button")[index]?.focus()
		})
	}

	function moveTab(event: KeyboardEvent, index: number) {
		if (event.altKey || event.ctrlKey || event.metaKey) return
		let next: number
		switch (event.key) {
			case "ArrowRight":
			case "ArrowDown":
				next = (index + 1) % tabKeys.length
				break
			case "ArrowLeft":
			case "ArrowUp":
				next = (index - 1 + tabKeys.length) % tabKeys.length
				break
			case "Home":
				next = 0
				break
			case "End":
				next = tabKeys.length - 1
				break
			default:
				return
		}
		event.preventDefault()
		focusTab(next)
	}

	const noteTitle = ref("")
	const submitState = ref<"idle" | "error" | "saved">("idle")
	const savedTitle = ref("")
	const statusForm = useTemplateRef<HTMLFormElement>("statusForm")
	const noteInvalid = computed(() => submitState.value === "error")
	const noteHint = computed(() => (noteInvalid.value ? copy.value.titleRequired : copy.value.fieldHint))
	const liveMessage = computed(() =>
		submitState.value === "saved" ? t("showcase.accessibility.saved", { title: savedTitle.value }) : "",
	)
	const statusProps = computed(() => (noteInvalid.value ? { status: "error" as const } : {}))

	function updateTitle(value: string) {
		noteTitle.value = value
		submitState.value = "idle"
		savedTitle.value = ""
	}

	function submitNote() {
		const title = noteTitle.value.trim()
		if (!title) {
			submitState.value = "error"
			savedTitle.value = ""
			void nextTick().then(() => {
				statusForm.value?.querySelector<HTMLInputElement>("#access-note-title")?.focus()
			})
			return
		}
		noteTitle.value = title
		savedTitle.value = title
		submitState.value = "saved"
	}
	return () => (
		<section id="accessibility" class="section" aria-labelledby="accessibility-title">
			<header class="section__head">
				<h2 id="accessibility-title">{t("showcase.nav.accessibility")}</h2>
				<p>{copy.value.lede}</p>
			</header>
			<article class="rule">
				<h3>{t("showcase.guide.access.title")}</h3>
				<p>{t("showcase.guide.access.text")}</p>
				<div class="demo contrast">
					<div class="demo__head">
						<div class="demo__heading">
							<h4 class="demo__title">{copy.value.calcTitle}</h4>
							<p class="demo__note">{copy.value.calcNote}</p>
						</div>
						<fieldset class="segmented" aria-label={copy.value.calcModeLabel}>
							<button
								class="ti-light"
								type="button"
								aria-pressed={calcMode.value === "light"}
								onClick={() => {
									calcMode.value = "light"
								}}
							>
								<span class="option-mark" aria-hidden="true">
									{"✓"}
								</span>
								{copy.value.light}
							</button>
							<button
								class="ti-light"
								type="button"
								aria-pressed={calcMode.value === "dark"}
								onClick={() => {
									calcMode.value = "dark"
								}}
							>
								<span class="option-mark" aria-hidden="true">
									{"✓"}
								</span>
								{copy.value.dark}
							</button>
						</fieldset>
					</div>
					<fieldset class="contrast__presets" aria-label={copy.value.calcPairsLabel}>
						{pairDefs.map((pair) => (
							<button
								key={pair.key}
								type="button"
								class="pair-chip ti-light"
								aria-pressed={isActivePair(pair)}
								onClick={() => applyPair(pair)}
							>
								<span
									class="pair-chip__swatch"
									style={{
										backgroundColor: themes[calcMode.value][pair.bg],
										color: themes[calcMode.value][pair.fg],
									}}
									aria-hidden="true"
								>
									{"Aa"}
								</span>
								<span>{copy.value.pairNames[pair.key]}</span>
								<span class="option-mark" aria-hidden="true">
									{"✓"}
								</span>
							</button>
						))}
					</fieldset>
					<div class="contrast__body">
						<div
							class="contrast__preview"
							style={{ backgroundColor: backgroundHex.value, color: foregroundHex.value }}
						>
							<span class="contrast__glyph" aria-hidden="true">
								{"Aa"}
							</span>
							<div>
								<p class="contrast__sample-title">{copy.value.calcSampleTitle}</p>
								<p class="contrast__sample-text">{copy.value.calcSampleText}</p>
							</div>
						</div>
						<div class="contrast__panel">
							<div class="contrast__fields">
								<label class="contrast__field">
									<span class="contrast__label">{copy.value.calcForeground}</span>
									<span class="select-shell">
										<select
											v-model={foreground.value}
											class="contrast__select ti-light"
											style={{ colorScheme: calcMode.value }}
										>
											{tokenGroups.map((group) => (
												<optgroup
													key={group.key}
													label={t(`showcase.colors.groups.${group.key}`)}
												>
													{group.tokens.map((token) => (
														<option key={token} value={token}>
															{t(`showcase.colors.roles.${token}`)}
															{" · "}
															{themes[calcMode.value][token]}
														</option>
													))}
												</optgroup>
											))}
										</select>
									</span>
								</label>
								<div class="contrast__swap">
									<TiButton
										variant="secondary"
										aria-label={copy.value.swapLabel}
										onClick={swapTokens}
									>
										{copy.value.swap}
									</TiButton>
								</div>
								<label class="contrast__field">
									<span class="contrast__label">{copy.value.calcBackground}</span>
									<span class="select-shell">
										<select
											v-model={background.value}
											class="contrast__select ti-light"
											style={{ colorScheme: calcMode.value }}
										>
											{tokenGroups.map((group) => (
												<optgroup
													key={group.key}
													label={t(`showcase.colors.groups.${group.key}`)}
												>
													{group.tokens.map((token) => (
														<option key={token} value={token}>
															{t(`showcase.colors.roles.${token}`)}
															{" · "}
															{themes[calcMode.value][token]}
														</option>
													))}
												</optgroup>
											))}
										</select>
									</span>
								</label>
							</div>
							<div class="contrast__result" role="status" aria-live="polite" aria-atomic="true">
								<div class="contrast__ratio">
									<span class="contrast__ratio-label">{copy.value.calcRatio}</span>
									<strong>
										{ratioText.value}
										<small>{":1"}</small>
									</strong>
								</div>
								<ul class="contrast__checks">
									<li>
										<span>{copy.value.calcNormal}</span>
										<TiTag size="small" tone={normalPass.value ? "success" : "error"}>
											{normalPass.value ? copy.value.pass : copy.value.fail}
										</TiTag>
									</li>
									<li>
										<span>{copy.value.calcLarge}</span>
										<TiTag size="small" tone={largePass.value ? "success" : "error"}>
											{largePass.value ? copy.value.pass : copy.value.fail}
										</TiTag>
									</li>
								</ul>
							</div>
						</div>
					</div>
					<p class="contrast__foot">{copy.value.calcFootnote}</p>
				</div>
				<div class="demo zoom">
					<div class="demo__head">
						<div class="demo__heading">
							<h4 class="demo__title">{copy.value.zoomTitle}</h4>
							<p class="demo__note">{copy.value.zoomNote}</p>
						</div>
						<fieldset class="segmented" aria-label={copy.value.zoomLabel}>
							<button
								class="ti-light"
								type="button"
								aria-pressed={zoom.value === 1}
								onClick={() => {
									zoom.value = 1
								}}
							>
								<span class="option-mark" aria-hidden="true">
									{"✓"}
								</span>
								{"100% "}
							</button>
							<button
								class="ti-light"
								type="button"
								aria-pressed={zoom.value === 2}
								onClick={() => {
									zoom.value = 2
								}}
							>
								<span class="option-mark" aria-hidden="true">
									{"✓"}
								</span>
								{"200% "}
							</button>
						</fieldset>
					</div>
					<div class={["zoom__page", { "zoom__page--large": zoom.value === 2 }]}>
						<p class="zoom__eyebrow">{copy.value.zoomEyebrow}</p>
						<p class="zoom__heading">{copy.value.zoomHeading}</p>
						<p class="zoom__text">{copy.value.zoomBody}</p>
						<div class="zoom__actions">
							<span class="zoom__button">{copy.value.zoomCancel}</span>
							<span class="zoom__button zoom__button--primary">{copy.value.zoomArchive}</span>
						</div>
					</div>
					<p class="zoom__foot">{copy.value.zoomFootnote}</p>
				</div>
			</article>
			<article class="rule">
				<h3>{t("showcase.guide.keyboard.title")}</h3>
				<p>{t("showcase.guide.keyboard.text")}</p>
				<div class="demo focus-demo">
					<div class="demo__head">
						<div class="demo__heading">
							<h4 class="demo__title">{copy.value.focusTitle}</h4>
							<p class="demo__note">{copy.value.focusNote}</p>
						</div>
						<span class="demo__meta">{copy.value.focusMeta}</span>
					</div>
					<div class="focus-demo__row">
						<span ref="focusOpener" class="focus-demo__trigger">
							<TiButton
								variant="secondary"
								aria-haspopup="dialog"
								aria-controls="access-focus-dialog"
								aria-expanded={dialogOpen.value}
								onClick={openFocusDialog}
							>
								{copy.value.openDialog}
							</TiButton>
						</span>
						<span class="focus-demo__hint">
							<kbd>{"Esc"}</kbd> {copy.value.focusHint}
						</span>
					</div>
					<dialog
						id="access-focus-dialog"
						ref="focusDialog"
						class="focus-dialog"
						aria-labelledby="access-focus-title"
						aria-describedby="access-focus-text"
						onClose={restoreFocus}
					>
						<div class="focus-dialog__body">
							<p class="focus-dialog__eyebrow">{copy.value.dialog.eyebrow}</p>
							<h4 id="access-focus-title" class="focus-dialog__title">
								{copy.value.dialog.title}
							</h4>
							<p id="access-focus-text" class="focus-dialog__text">
								{copy.value.dialog.text}
							</p>
							<div class="focus-dialog__actions">
								<button
									ref="focusCancel"
									type="button"
									class="dialog-button dialog-button--primary ti-light"
									onClick={closeFocusDialog}
								>
									{copy.value.dialog.keep}
								</button>
								<button type="button" class="dialog-button ti-light" onClick={closeFocusDialog}>
									{copy.value.dialog.discard}
								</button>
							</div>
						</div>
					</dialog>
				</div>
				<div class="demo keys">
					<div class="demo__head">
						<div class="demo__heading">
							<h4 class="demo__title">{copy.value.keysTitle}</h4>
							<p class="demo__note">{copy.value.keysNote}</p>
						</div>
						<span class="keys__hints" aria-hidden="true">
							<kbd>{"←"}</kbd>
							<kbd>{"→"}</kbd>
							<kbd>{"Home"}</kbd>
							<kbd>{"End"}</kbd>
						</span>
					</div>
					<div ref="tablist" class="keys__tabs" role="tablist" aria-label={copy.value.keysLabel}>
						{tabKeys.map((key, index) => (
							<button
								id={`access-tab-${key}`}
								key={key}
								type="button"
								role="tab"
								class="keys__tab ti-light"
								aria-selected={index === activeTab.value}
								aria-controls={`access-panel-${key}`}
								tabindex={index === activeTab.value ? 0 : -1}
								onClick={() => {
									activeTab.value = index
								}}
								onKeydown={(event) => {
									moveTab(event, index)
								}}
							>
								<span class="option-mark" aria-hidden="true">
									{"✓"}
								</span>
								{copy.value.tabs[key].label}
							</button>
						))}
					</div>
					{tabKeys.map((key, index) => (
						<div
							v-show={index === activeTab.value}
							id={`access-panel-${key}`}
							key={key}
							class="keys__panel ti-light"
							role="tabpanel"
							aria-labelledby={`access-tab-${key}`}
							tabindex={0}
						>
							<span class="keys__step" aria-hidden="true">
								{(index + 1).toString().padStart(2, "0")}
							</span>
							<p>
								<strong>{copy.value.tabs[key].title}</strong> {copy.value.tabs[key].text}
							</p>
						</div>
					))}
				</div>
			</article>
			<article class="rule">
				<h3>{t("showcase.guide.feedback.title")}</h3>
				<p>{t("showcase.guide.feedback.text")}</p>
				<div class="demo status-demo">
					<div class="demo__head">
						<div class="demo__heading">
							<h4 class="demo__title">{copy.value.statusTitle}</h4>
							<p class="demo__note">{copy.value.statusNote}</p>
						</div>
						<span class="demo__meta">
							<code>{"aria-describedby"}</code>
							<code>{'role="status"'}</code>
						</span>
					</div>
					<form
						ref="statusForm"
						class="status-form"
						novalidate
						onSubmit={(event) => {
							event.preventDefault()
							submitNote()
						}}
					>
						<div class={["status-form__field", { "status-form__field--error": noteInvalid.value }]}>
							<TiInput
								id="access-note-title"
								modelValue={noteTitle.value}
								label={copy.value.fieldLabel}
								placeholder={copy.value.fieldPlaceholder}
								hint={noteHint.value}
								{...statusProps.value}
								maxlength={24}
								onUpdate:modelValue={updateTitle}
							/>
						</div>
						<div class="status-form__actions">
							<TiButton type="submit" variant="primary">
								{copy.value.save}
							</TiButton>
							<span class="status-form__count" aria-hidden="true">
								{noteTitle.value.length}
								{"/24"}
							</span>
						</div>
					</form>
					<div class="status-demo__live">
						<p class="status-demo__live-head">{copy.value.liveLabel}</p>
						<div class="status-demo__live-body">
							<p class="status-demo__message" role="status" aria-live="polite" aria-atomic="true">
								{liveMessage.value}
							</p>
							{!liveMessage.value ? (
								<p class="status-demo__idle" aria-hidden="true">
									{copy.value.statusIdle}
								</p>
							) : null}
						</div>
					</div>
				</div>
			</article>
		</section>
	)
})
</script>

<style scoped lang="stylus">
.demo
	container-type: inline-size
	font-size: var(--ti-font-size-body)
	line-height: 1.5
	overflow-wrap: anywhere
	h4, p:not(.contrast__foot, .zoom__foot), ul
		margin: 0
	ul
		padding: 0
		list-style: none
	code
		font-family: var(--ti-font-mono)
	button:focus-visible, select:focus-visible, [tabindex]:focus-visible
		outline: 2px solid var(--ti-color-focus)
		outline-offset: 2px

.demo + .demo
	margin-top: var(--ti-space-6)

.demo__head
	margin-bottom: var(--ti-space-5)

.demo__heading
	display: grid
	flex: 1 1 13rem
	gap: var(--ti-space-1)
	min-width: unquote("min(100%, 13rem)")

.demo__meta
	display: inline-flex
	flex: none
	flex-wrap: wrap
	gap: 4px
	align-items: center
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-caption)
	line-height: 1.4

.demo__meta code
	padding: 2px 6px
	border: 1px solid var(--ti-color-border)
	border-radius: 6px
	background: var(--ti-color-canvas)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-caption)

.contrast__swap :deep(.n-button)
	background: var(--ti-color-selection)
	color: var(--ti-color-on-selection)
	width: 100%
	min-height: 44px

.demo kbd
	display: inline-grid
	place-items: center
	min-width: 1.65em
	min-height: 1.65em
	padding: 0 0.35em
	border: 1px solid var(--ti-color-border)
	border-bottom-color: var(--ti-color-border-strong)
	border-radius: 5px
	background: var(--ti-color-canvas)
	color: var(--ti-color-text-secondary)
	font: unquote("500 0.6875rem / 1 var(--ti-font-mono)")

.segmented
	display: inline-flex
	flex: none
	gap: 2px
	min-width: 0
	margin: 0
	padding: var(--ti-space-1)
	border: 0
	border-radius: var(--ti-radius-pill)
	background: var(--ti-well)

.option-mark
	display: inline-grid
	place-items: center
	flex: none
	width: 12px
	height: 12px
	font-size: 0.6875rem
	font-weight: 700
	line-height: 1
	visibility: hidden

.segmented button[aria-pressed='true'] .option-mark, .pair-chip[aria-pressed='true'] .option-mark, .keys__tab[aria-selected='true'] .option-mark
	visibility: visible

.segmented button
	display: inline-flex
	align-items: center
	justify-content: center
	gap: 4px
	min-height: 36px
	padding: 0 var(--ti-space-3)
	border: 0
	border-radius: var(--ti-radius-pill)
	background: transparent
	color: var(--ti-color-text-secondary)
	font: unquote("500 var(--ti-font-size-label) / 1 var(--ti-font-sans)")
	cursor: pointer
	transition: background-color var(--ti-motion-duration) var(--ti-motion-easing),
    color var(--ti-motion-duration) var(--ti-motion-easing)
	&:hover
		color: var(--ti-color-text)
	&[aria-pressed='true']
		background: var(--ti-color-selection)
		color: var(--ti-color-on-selection)

.contrast__presets
	display: flex
	flex-wrap: wrap
	gap: var(--ti-space-2)
	min-width: 0
	margin: 0 0 var(--ti-space-5)
	padding: 0
	border: 0

.pair-chip
	display: inline-flex
	align-items: center
	gap: 4px
	min-height: 36px
	padding: 3px 8px 3px 4px
	border: 0
	border-radius: var(--ti-radius-pill)
	background: var(--ti-color-canvas)
	color: var(--ti-color-text-secondary)
	font: unquote("500 var(--ti-font-size-label) / 1.2 var(--ti-font-sans)")
	cursor: pointer
	transition: color var(--ti-motion-duration) var(--ti-motion-easing),
    background-color var(--ti-motion-duration) var(--ti-motion-easing)
	&:hover
		background-color: var(--ti-well)
		color: var(--ti-color-text)
	&[aria-pressed='true']
		background: var(--ti-color-selection)
		color: var(--ti-color-on-selection)

.pair-chip__swatch
	display: grid
	place-items: center
	flex: none
	width: 22px
	height: 22px
	border: 1px solid var(--ti-color-border)
	border-radius: 50%
	font: unquote("600 0.625rem / 1 var(--ti-font-serif)")

.pair-chip .option-mark
	width: 10px
	height: 10px
	font-size: 0.625rem

.contrast__body
	display: grid
	gap: var(--ti-space-6)
	align-items: stretch

.contrast__preview
	display: grid
	align-content: space-between
	gap: var(--ti-space-3)
	min-width: 0
	min-height: 132px
	padding: var(--ti-space-4)
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)

.contrast__glyph
	font: unquote("400 2.25rem / 1 var(--ti-font-serif)")

.contrast__sample-title
	color: inherit
	font: unquote("500 0.875rem / 1.4 var(--ti-font-sans)")

.contrast__sample-text
	margin-top: 2px
	color: inherit
	font-size: var(--ti-font-size-label)
	line-height: 1.5
	text-wrap: pretty

.contrast__panel
	display: grid
	align-content: start
	gap: var(--ti-space-4)
	min-width: 0

.contrast__fields
	display: grid
	gap: var(--ti-space-2)
	align-items: end

.contrast__field
	display: grid
	gap: var(--ti-space-2)
	min-width: 0

.contrast__label
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	font-weight: 500
	line-height: 1.2

.select-shell
	position: relative
	display: block
	min-width: 0
	&::after
		position: absolute
		top: 50%
		right: 10px
		color: var(--ti-color-text-secondary)
		content: '▾'
		font-size: 0.75rem
		line-height: 1
		pointer-events: none
		transform: translateY(-50%)

.contrast__select
	width: 100%
	min-width: 0
	min-height: 44px
	padding: 6px 28px 6px 14px
	border: 0
	border-radius: var(--ti-radius-control)
	appearance: none
	background: var(--ti-color-raised)
	color: var(--ti-color-text)
	font: unquote("var(--ti-font-size-body) / 1.3 var(--ti-font-sans)")
	text-overflow: ellipsis
	cursor: pointer
	&:hover
		background-color: var(--ti-color-selection)

.contrast__swap
	display: flex
	justify-self: stretch

.contrast__result
	display: flex
	flex-wrap: wrap
	align-items: center
	justify-content: space-between
	gap: var(--ti-space-2)
	padding-block: var(--ti-space-2)

.contrast__ratio
	display: grid
	gap: 2px

.contrast__ratio-label
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-caption)
	font-weight: 500
	letter-spacing: 0.04em
	line-height: 1.2
	text-transform: uppercase

.contrast__ratio strong
	color: var(--ti-color-text)
	font: unquote("500 1.75rem / 1 var(--ti-font-mono)")
	letter-spacing: -0.03em
	white-space: nowrap

.contrast__ratio small
	margin-left: 2px
	color: var(--ti-color-text-secondary)
	font-size: 0.75rem
	font-weight: 400
	letter-spacing: 0

.contrast__checks
	display: grid
	flex: 1 1 11rem
	gap: 6px
	min-width: 0

.contrast__checks li
	display: flex
	flex-wrap: wrap
	align-items: center
	justify-content: space-between
	gap: var(--ti-space-2)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.35

.contrast__foot
	margin: var(--ti-space-4) 0 0
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.5

.zoom__page
	max-width: 20rem
	margin-inline: auto
	display: grid
	gap: 0.65em
	width: 100%
	padding: 0.9em
	border-radius: var(--ti-radius-control)
	background: var(--ti-color-raised)
	color: var(--ti-color-text)
	font-size: var(--ti-font-size-body)
	line-height: 1.55
	transition: font-size var(--ti-motion-duration) var(--ti-motion-easing)

.zoom__page--large
	font-size: calc(var(--ti-font-size-body) * 2)

.zoom__eyebrow
	color: var(--ti-color-text-secondary)
	font: unquote("500 0.8em / 1.3 var(--ti-font-mono)")
	letter-spacing: 0.06em
	text-transform: uppercase

.zoom__heading
	color: var(--ti-color-text)
	font: unquote("400 1.18em / 1.28 var(--ti-font-serif)")
	text-wrap: balance

.zoom__text
	color: var(--ti-color-text-secondary)
	line-height: 1.55
	text-wrap: pretty

.zoom__actions
	display: flex
	flex-wrap: wrap
	align-items: center
	gap: 0.45em
	margin-top: 0.15em

.zoom__button
	display: inline-flex
	align-items: center
	justify-content: center
	min-width: 0
	max-width: 100%
	min-height: unquote("max(44px, 2.6em)")
	padding: 0.45em 0.8em
	border-radius: var(--ti-radius-control)
	background: var(--ti-color-surface)
	color: var(--ti-color-text)
	font: inherit
	line-height: 1.25
	text-align: center
	text-wrap: balance

.zoom__button--primary
	background: var(--ti-color-accent)
	color: var(--ti-color-on-accent)

.zoom__foot
	margin: var(--ti-space-4) 0 0
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.5

.focus-demo__row
	display: flex
	flex-wrap: wrap
	align-items: center
	gap: var(--ti-space-2)

.focus-demo__trigger
	display: inline-flex
	min-width: 0

.focus-demo__hint
	display: inline-flex
	flex-wrap: wrap
	align-items: center
	gap: 6px
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.4

.focus-dialog
	width: unquote("min(24rem, calc(100vw - 1.5rem))")
	max-width: none
	max-height: calc(100dvh - 1.5rem)
	padding: 0
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-surface)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-raised)
	color: var(--ti-color-text)
	box-shadow: var(--ti-shadow-floating)
	overflow: auto
	&::backdrop
		background: rgba(20,20,19,.45)
		background: unquote("color-mix(in srgb, var(--ti-palette-ink) 45%, transparent)")

.focus-dialog__body
	display: grid
	gap: var(--ti-space-2)
	padding: var(--ti-space-4)

.focus-dialog__eyebrow
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-caption)
	font-weight: 500
	letter-spacing: 0.06em
	line-height: 1.3
	text-transform: uppercase

.focus-dialog__title
	color: var(--ti-color-text)
	font: unquote("400 1.25rem / 1.3 var(--ti-font-serif)")

.focus-dialog__text
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.6
	text-wrap: pretty

.focus-dialog__actions
	display: flex
	flex-wrap: wrap
	gap: var(--ti-space-2)
	margin-top: var(--ti-space-2)

.dialog-button
	min-height: 40px
	padding: 0 var(--ti-space-3)
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-control)
	background: var(--ti-color-surface)
	color: var(--ti-color-text)
	font: unquote("500 var(--ti-font-size-label) / 1.2 var(--ti-font-sans)")
	cursor: pointer
	transition: border-color var(--ti-motion-duration) var(--ti-motion-easing),
    background-color var(--ti-motion-duration) var(--ti-motion-easing)
	&:hover
		border-color: var(--ti-color-border-strong)

.focus-dialog .dialog-button:focus
	outline: 2px solid var(--ti-color-focus)
	outline-offset: 2px

.dialog-button--primary
	border-color: var(--ti-color-accent)
	background: var(--ti-color-accent)
	color: var(--ti-color-on-accent)
	&:hover
		border-color: var(--ti-color-accent-hover)
		background: var(--ti-color-accent-hover)

.keys__hints
	display: inline-flex
	flex: none
	flex-wrap: wrap
	gap: 4px
	align-items: center

.keys__tabs
	display: flex
	flex-wrap: wrap
	gap: 3px
	padding: 3px
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-control)
	background: var(--ti-color-canvas)

.keys__tab
	display: inline-flex
	flex: 1 1 auto
	align-items: center
	justify-content: center
	gap: 3px
	min-width: 0
	min-height: 36px
	padding: 6px 8px
	border: 0
	border-radius: calc(var(--ti-radius-control) - 4px)
	background: transparent
	color: var(--ti-color-text-secondary)
	font: unquote("500 var(--ti-font-size-label) / 1.2 var(--ti-font-sans)")
	cursor: pointer
	transition: background-color var(--ti-motion-duration) var(--ti-motion-easing),
    color var(--ti-motion-duration) var(--ti-motion-easing)
	&:hover
		background: var(--ti-color-raised)
		color: var(--ti-color-text)
	&[aria-selected='true']
		background: var(--ti-color-selection)
		color: var(--ti-color-on-selection)

.keys__panel
	display: flex
	align-items: flex-start
	gap: var(--ti-space-3)
	margin-top: var(--ti-space-2)
	padding: var(--ti-space-3)
	border-radius: var(--ti-radius-control)
	background: var(--ti-color-raised)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.55
	p
		color: inherit
	strong
		color: var(--ti-color-text)
		font-weight: 600

.keys__step
	display: grid
	place-items: center
	flex: none
	min-width: 28px
	height: 28px
	border-radius: 50%
	background: var(--ti-color-selection)
	color: var(--ti-color-on-selection)
	font: unquote("500 var(--ti-font-size-caption) / 1 var(--ti-font-mono)")

.status-form
	display: grid
	gap: var(--ti-space-3)

.status-form__actions
	display: flex
	flex-wrap: wrap
	align-items: center
	gap: var(--ti-space-2)

.status-form__count
	color: var(--ti-color-text-secondary)
	font: unquote("var(--ti-font-size-caption) / 1 var(--ti-font-mono)")

.status-form__field
	min-width: 0

.status-form__field--error :deep(.ti-input__hint)
	color: var(--ti-color-error)

.status-demo__live
	display: grid
	gap: 6px
	margin-top: var(--ti-space-3)
	padding: var(--ti-space-3)
	border-inline-start: 3px solid var(--ti-color-accent)
	border-radius: var(--ti-radius-control)
	background: var(--ti-color-canvas)

.status-demo__live-head
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-caption)
	font-weight: 500
	letter-spacing: 0.04em
	line-height: 1.2
	text-transform: uppercase

.status-demo__live-body
	display: grid

.status-demo__message, .status-demo__idle
	grid-area: unquote("1 / 1")
	font-size: var(--ti-font-size-label)
	line-height: 1.55

.status-demo__message
	color: var(--ti-color-text)

.status-demo__idle
	color: var(--ti-color-text-secondary)

@container (min-width: 430px)
	.contrast__fields
		grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr)
	.contrast__swap
		justify-self: auto
	.contrast__swap :deep(.n-button)
		width: auto

@container (min-width: 700px)
	.contrast__body
		grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr)

@media (any-pointer: coarse)
	.segmented button, .pair-chip, .contrast__select, .keys__tab, .dialog-button, .demo :deep(.n-button), .demo :deep(.n-input)
		min-height: 44px

@media (min-width: 820px)
	.zoom
		display: grid
		grid-template-columns: 1fr 1fr
		align-items: center
		gap: var(--ti-space-4)
		.demo__head
			display: grid
			align-self: end
			justify-items: start
			gap: var(--ti-space-4)
			margin: 0
		.zoom__page
			grid-column: 2
			grid-row: 1 / 3
		.zoom__foot
			align-self: start
			margin: 0
</style>
