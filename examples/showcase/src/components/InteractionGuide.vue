<script lang="tsx">
import { foundations, NSwitch, TiButton, TiInput } from "@teal-ink/vue"
import { Transition, defineComponent, computed, nextTick, onBeforeUnmount, reactive, ref } from "vue"
import { useI18n } from "vue-i18n"

import type en from "../assets/i18n/en.json"

export default defineComponent(() => {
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
		notesEl.value?.querySelector<HTMLElement>(`[data-note="${note.id}"] [data-confirm-cancel]`)?.focus()
	}

	async function cancelDelete(note: NoteState) {
		note.confirming = false
		await nextTick()
		notesEl.value?.querySelector<HTMLElement>(`[data-note="${note.id}"] [data-delete-trigger]`)?.focus()
	}

	async function confirmDelete(note: NoteState) {
		const index = notes.value.findIndex((item) => item.id === note.id)
		if (index < 0) return
		notes.value.splice(index, 1)
		recoveryLive.value = { kind: "deleted", id: note.id }
		await nextTick()
		const next = notes.value[Math.min(index, notes.value.length - 1)]
		if (next) {
			notesEl.value
				?.querySelector<HTMLElement>(`[data-note="${next.id}"] :is([data-row-action], [data-confirm-cancel])`)
				?.focus()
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
	const replay = ref(0)
	const curves = [
		["linear", "M0 50L100 5"],
		[foundations.motionEasing, "M0 50C0 50 58 5 100 5"],
		[foundations.motionExit, "M0 50C40 50 100 5 100 5"],
		[foundations.motionMove, "M0 50C40 50 20 5 100 5"],
		...[foundations.motionSettle, foundations.motionBounce].map(
			(curve) =>
				[
					curve,
					"M" +
						curve
							.slice(7, -1)
							.split(",")
							.map((v, i, a) => `${(100 * i) / (a.length - 1)} ${50 - 45 * Number(v)}`)
							.join("L"),
				] as const,
		),
	] as const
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
		replay.value = 0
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
	return () => (
		<section id="interaction" class="section" aria-labelledby="interaction-title">
			<header class="section__head">
				<h2 id="interaction-title">{t("showcase.nav.interaction")}</h2>
				<p>{copy.value.intro}</p>
			</header>
			<article class="rule">
				<h3>{t("showcase.guide.action.title")}</h3>
				<p>{t("showcase.guide.action.text")}</p>
				<form
					ref={formEl}
					class="demo form-demo"
					novalidate
					onSubmit={(event) => {
						event.preventDefault()
						saveProfile()
					}}
				>
					<div class="demo__head">
						<span class="demo__label">{copy.value.form.label}</span>
					</div>
					<p class="demo__tip">{copy.value.form.tip}</p>
					<div class="form__fields" aria-busy={submitting.value}>
						<div class="field">
							<TiInput
								id="profile-name"
								modelValue={form.name}
								label={copy.value.form.nameLabel}
								{...nameProps.value}
								readonly={submitting.value}
								aria-required="true"
								{...{ autocomplete: "name" }}
								onUpdate:modelValue={(event) => {
									updateField("name", event)
								}}
								onBlur={() => {
									touched.name = true
								}}
							/>
							{nameError.value ? (
								<p id="profile-name-error" class="field-error">
									<span class="field-error__mark" aria-hidden="true">
										{"!"}
									</span>
									{nameError.value}
								</p>
							) : null}
						</div>
						<div class="field">
							<TiInput
								id="profile-email"
								type="text"
								modelValue={form.email}
								label={copy.value.form.emailLabel}
								{...emailProps.value}
								readonly={submitting.value}
								aria-required="true"
								{...{ autocomplete: "email" }}
								onUpdate:modelValue={(event) => {
									updateField("email", event)
								}}
								onBlur={() => {
									touched.email = true
								}}
							/>
							{emailError.value ? (
								<p id="profile-email-error" class="field-error">
									<span class="field-error__mark" aria-hidden="true">
										{"!"}
									</span>
									{emailError.value}
								</p>
							) : null}
						</div>
					</div>
					<div class="form__actions">
						<TiButton type="submit" variant="primary" loading={submitting.value}>
							{copy.value.form.save}
						</TiButton>
						<TiButton variant="secondary" disabled={submitting.value} onClick={discardDraft}>
							{copy.value.form.cancel}
						</TiButton>
					</div>
					<p class="feedback" role="status" aria-live="polite" aria-atomic="true">
						{formStatus.value}
					</p>
					<details>
						<summary>{t("showcase.checks")}</summary>
						<ul class="specs">
							{copy.value.form.specs.map((spec) => (
								<li key={spec}>{spec}</li>
							))}
						</ul>
					</details>
				</form>
			</article>
			<article class="rule">
				<h3>{t("showcase.guide.recovery.title")}</h3>
				<p>{t("showcase.guide.recovery.text")}</p>
				<div class="demo recovery-demo">
					<div class="demo__head">
						<span class="demo__label">{copy.value.recovery.label}</span>
					</div>
					{notes.value.length ? (
						<ul ref={notesEl} class="notes" aria-label={copy.value.recovery.label}>
							{notes.value.map((note) => (
								<li
									key={note.id}
									class={["note", { "note--archived": note.archived }]}
									data-note={note.id}
								>
									<div class="note__head">
										<div class="note__body">
											<p id={`note-title-${note.id}`} class="note__title">
												{noteTitle(note.id)}
											</p>
											<p class={["note__state", { "note__state--archived": note.archived }]}>
												<span class="note__mark" aria-hidden="true">
													{note.archived ? "✓" : "•"}
												</span>{" "}
												{note.archived
													? copy.value.recovery.archived
													: copy.value.recovery.inbox}
											</p>
										</div>
										{!note.confirming ? (
											<div class="note__actions">
												<TiButton
													data-row-action
													variant={note.archived ? "secondary" : "primary"}
													aria-describedby={`note-title-${note.id}`}
													onClick={() => toggleArchive(note)}
												>
													{note.archived
														? copy.value.recovery.undo
														: copy.value.recovery.archive}
												</TiButton>
												<TiButton
													data-delete-trigger
													variant="text"
													class="delete-trigger"
													aria-describedby={`note-title-${note.id}`}
													onClick={() => startDelete(note)}
												>
													{copy.value.recovery.delete}
												</TiButton>
											</div>
										) : null}
									</div>
									{note.confirming ? (
										<fieldset
											class="confirm"
											aria-label={copy.value.recovery.confirmGroup}
											aria-describedby={`confirm-text-${note.id}`}
											{...{
												onKeydownCapture: (event: KeyboardEvent) => {
													if (event.key === "Escape") {
														event.stopPropagation()
														event.preventDefault()
														cancelDelete(note)
													}
												},
											}}
										>
											<p id={`confirm-text-${note.id}`}>
												{t("showcase.interaction.recovery.confirmText", {
													title: noteTitle(note.id),
												})}
											</p>
											<div class="confirm__actions">
												<TiButton
													class="confirm__cancel"
													data-confirm-cancel
													variant="secondary"
													onClick={() => cancelDelete(note)}
												>
													{copy.value.recovery.confirmCancel}
												</TiButton>
												<button
													type="button"
													class="danger"
													onClick={() => confirmDelete(note)}
												>
													{copy.value.recovery.confirmDelete}
												</button>
											</div>
										</fieldset>
									) : null}
								</li>
							))}
						</ul>
					) : (
						<div ref={emptyEl} class="empty">
							<p>{copy.value.recovery.empty}</p>
							<TiButton variant="primary" onClick={restoreNotes}>
								{copy.value.recovery.restore}
							</TiButton>
						</div>
					)}
					<p class="feedback" role="status" aria-live="polite" aria-atomic="true">
						{recoveryStatus.value}
					</p>
					<details>
						<summary>{t("showcase.checks")}</summary>
						<ul class="specs">
							{copy.value.recovery.specs.map((spec) => (
								<li key={spec}>{spec}</li>
							))}
						</ul>
					</details>
				</div>
			</article>
			<article class="rule">
				<h3>{t("showcase.guide.motion.title")}</h3>
				<p>{t("showcase.guide.motion.text")}</p>
				<div class={["demo motion-demo", { "motion-demo--reduced": effectiveReduced.value }]}>
					<div class="demo__head">
						<span class="demo__label">{copy.value.motion.label}</span>
						<div class="toggle">
							<NSwitch
								value={effectiveReduced.value}
								disabled={prefersReduced.value}
								aria-label={
									prefersReduced.value ? copy.value.motion.systemReduce : copy.value.motion.reduce
								}
								onUpdate:value={(value) => {
									replay.value = 0
									reduceDemo.value = value === true
								}}
							/>
							<span>
								{prefersReduced.value ? copy.value.motion.systemReduce : copy.value.motion.reduce}
							</span>
						</div>
					</div>
					<div class={["book", { "book--filed": noticeOpen.value }]} aria-hidden="true">
						<div class="spread" style={{ "--page": choice.value }}>
							{copy.value.motion.options.map((name, i) => (
								<div class="page" key={name}>
									<span>{i === 0 ? "II" : "III"}</span>
									<strong>{name}</strong>
								</div>
							))}
							<span class="ribbon" />
						</div>
					</div>
					<fieldset class="segmented" aria-label={copy.value.motion.groupLabel}>
						{copy.value.motion.options.map((option, index) => (
							<button
								key={index}
								type="button"
								class="segment ti-light"
								disabled={noticeOpen.value}
								aria-pressed={choice.value === index}
								onClick={() => chooseMotion(index)}
							>
								<span class="segment__mark" aria-hidden="true">
									{choice.value === index ? "✓" : ""}
								</span>
								<span>{option}</span>
							</button>
						))}
					</fieldset>
					<div class="motion-stage">
						<div class="motion-stage__head">
							<p>{copy.value.motion.stageLabel}</p>
							<TiButton
								variant="secondary"
								aria-expanded={noticeOpen.value}
								aria-controls="motion-notice"
								onClick={toggleNotice}
							>
								{noticeOpen.value ? copy.value.motion.hide : copy.value.motion.show}
							</TiButton>
						</div>
						<Transition name="notice" css={!effectiveReduced.value}>
							{noticeOpen.value ? (
								<p id="motion-notice" class="notice ti-glass">
									<span class="notice__mark" aria-hidden="true">
										{"✓"}
									</span>
									<span>{copy.value.motion.notice}</span>
								</p>
							) : null}
						</Transition>
					</div>
					<div class="motion-demo__foot">
						<p class="motion-readout">
							<span>
								{effectiveReduced.value
									? copy.value.motion.reducedReadout
									: copy.value.motion.normalReadout}
							</span>
						</p>
						<p class="feedback" role="status" aria-live="polite" aria-atomic="true">
							{motionStatus.value}
						</p>
					</div>
					<details class="timing">
						<summary>{copy.value.motion.details}</summary>
						<div class="demo__head">
							<strong>{copy.value.motion.curveTitle}</strong>
							<TiButton disabled={effectiveReduced.value} onClick={() => replay.value++}>
								{copy.value.motion.play}
							</TiButton>
						</div>
						<p>{copy.value.motion.axes}</p>
						<div class="curves">
							{curves.map(([ease, path], i) => (
								<div class="curve" key={ease}>
									<svg viewBox="0 0 100 54" aria-hidden="true">
										<path d="M0 5H100V50H0Z" stroke="var(--ti-color-border)" fill="none" />
										<path d={path} stroke="currentColor" stroke-width="2" fill="none" />
									</svg>
									<strong>{copy.value.motion.names[i]}</strong>
									<code>{i < 4 ? ease : i === 4 ? "--ti-motion-settle" : "--ti-motion-bounce"}</code>
									<p>{copy.value.motion.uses[i]}</p>
									<div class="track" aria-hidden="true">
										<span
											key={replay.value}
											class={{ playing: replay.value > 0 && !effectiveReduced.value }}
											style={{
												animationTimingFunction: ease,
												animationDuration:
													i < 4
														? foundations.motionDuration
														: foundations.motionSpringDuration,
											}}
										/>
									</div>
								</div>
							))}
						</div>
						<p>{copy.value.motion.spring}</p>
						<ul class="specs">
							{copy.value.motion.specs.map((spec) => (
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
.book
	display: grid
	place-items: center
	padding: 32px 8px
	background: var(--ti-color-selection)
	border-radius: var(--ti-radius-control)

.spread
	container-type: inline-size
	position: relative
	display: grid
	grid-template-columns: 1fr 1fr
	width: unquote("min(100%, 24rem)")
	box-shadow: 0 3px var(--ti-color-border), 0 6px var(--ti-color-raised), var(--ti-shadow-floating)
	border-radius: 6px
	transform-origin: bottom
	transition: transform var(--demo-motion) var(--ti-motion-move), box-shadow var(--demo-motion) var(--ti-motion-easing)

.book--filed .spread
	transform: translateY(12px) scale(.84)
	box-shadow: 0 4px var(--ti-color-support), 0 9px var(--ti-color-accent-text)

.page
	display: grid
	align-content: center
	gap: 8px
	padding: 32px 8px 24px
	border-radius: 6px
	text-align: center
	overflow-wrap: anywhere
	font-family: var(--ti-font-serif)
	background: var(--ti-color-raised)
	span
		color: var(--ti-color-accent-text)
	&:first-child
		background: linear-gradient(to left, var(--ti-color-border), transparent 12%), var(--ti-color-raised)
	&:nth-child(2)
		background: linear-gradient(to right, var(--ti-color-border), transparent 6%), var(--ti-color-raised)

.ribbon
	position: absolute
	top: -3px
	left: calc(25% - 8px)
	width: 16px
	height: 28px
	clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%)
	background: var(--ti-color-accent-text)
	transform: translateX(calc(var(--page) * 50cqw))
	transition: transform var(--demo-motion) var(--ti-motion-easing)

@supports (transition-timing-function: linear(0, 1))
	.motion-demo:not(.motion-demo--reduced) .ribbon
		transition: transform var(--ti-motion-spring-duration) var(--ti-motion-bounce)

.timing
	min-width: 0
	summary
		cursor: pointer
		padding-block: var(--ti-space-3)
	> * + *
		margin-top: var(--ti-space-3)

.curves
	display: grid
	grid-template-columns: unquote("repeat(auto-fit, minmax(min(100%, 15rem), 1fr))")
	gap: var(--ti-space-3)

.curve
	display: grid
	grid-template-rows: auto auto auto 1fr auto
	gap: var(--ti-space-2)
	padding: var(--ti-space-4)
	background: var(--ti-color-raised)
	border-radius: var(--ti-radius-control)
	overflow-wrap: anywhere
	svg
		width: 100%
		height: 88px
		color: var(--ti-color-accent-text)
	code
		font-size: var(--ti-font-size-label)

.track
	margin: 10px
	height: 2px
	background: var(--ti-color-border)
	span
		display: block
		position: relative
		top: -5px
		width: 100%
		&.playing
			animation-name: travel
		&::after
			content: ""
			display: block
			margin-inline-start: auto
			width: 12px
			height: 12px
			border-radius: 50%
			background: var(--ti-color-accent-text)

@keyframes travel
	from
		transform: translateX(calc(12px - 100%))
	to
		transform: translateX(0)

.demo
	--demo-motion: var(--ti-motion-duration)
	display: grid
	gap: var(--ti-space-4)
	p, ul
		margin: 0

.field
	display: grid
	gap: var(--ti-space-1)
	min-width: 0

.form__fields
	display: grid
	grid-template-columns: unquote("repeat(auto-fit, minmax(min(100%, 11.5rem), 1fr))")
	gap: var(--ti-space-4)
	align-items: start

.form__actions
	display: flex
	flex-wrap: wrap
	align-items: center
	gap: var(--ti-space-3)

.field-error
	display: flex
	align-items: flex-start
	gap: var(--ti-space-2)
	color: var(--ti-color-error)
	font-size: var(--ti-font-size-label)
	line-height: 1.5

.field-error__mark
	display: inline-grid
	place-items: center
	flex: none
	width: 1.125rem
	height: 1.125rem
	margin-top: 0.1em
	border: 1px solid currentColor
	border-radius: 50%
	font-size: 0.6875rem
	font-weight: 700
	line-height: 1

.notes
	display: grid
	gap: var(--ti-space-3)
	padding: 0
	list-style: none

.note
	display: grid
	gap: var(--ti-space-3)
	min-width: 0
	padding: var(--ti-space-3)
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-raised)
	transition: background-color var(--demo-motion) var(--ti-motion-easing),
    border-color var(--demo-motion) var(--ti-motion-easing)

.note--archived
	background: var(--ti-color-canvas)

.note__head
	display: flex
	flex-wrap: wrap
	align-items: center
	justify-content: space-between
	gap: var(--ti-space-3)
	min-width: 0

.note__body
	display: grid
	gap: var(--ti-space-1)
	min-width: 0

.note__title
	font-size: var(--ti-font-size-body)
	font-weight: 600
	line-height: 1.5

.note__state
	display: inline-flex
	align-items: center
	gap: var(--ti-space-2)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.4

.note__mark
	flex: none

.note__state--archived .note__mark
	color: var(--ti-color-success)

.note__actions
	display: flex
	flex-wrap: wrap
	align-items: center
	gap: var(--ti-space-2)

.delete-trigger
	--n-text-color: var(--ti-color-error)
	--n-text-color-hover: var(--ti-color-error)
	--n-text-color-pressed: var(--ti-color-error)
	--n-text-color-focus: var(--ti-color-error)
	color: var(--ti-color-error)
	:deep(.n-button__content)
		color: var(--ti-color-error)

.confirm
	display: grid
	gap: var(--ti-space-3)
	min-inline-size: 0
	margin: 0
	padding: var(--ti-space-3) 0 0
	border: 0
	border-top: 1px solid var(--ti-color-border-subtle)

.confirm p
	font-size: var(--ti-font-size-label)
	line-height: 1.55

.confirm__actions
	display: flex
	flex-wrap: wrap
	gap: var(--ti-space-2)

.danger
	display: inline-flex
	align-items: center
	justify-content: center
	min-width: 44px
	min-height: 44px
	padding: 0 var(--ti-space-4)
	border: 1px solid transparent
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-error)
	color: var(--ti-color-canvas)
	font: unquote("500 var(--ti-font-size-body) / var(--ti-line-height-control) var(--ti-font-sans)")
	cursor: pointer
	transition: filter var(--demo-motion) var(--ti-motion-easing)
	&:hover
		filter: brightness(1.06)
	&:active
		filter: brightness(0.94)
	&:focus-visible
		outline: 2px solid var(--ti-color-focus)
		outline-offset: 2px

.empty
	display: grid
	justify-items: start
	gap: var(--ti-space-3)
	padding: var(--ti-space-4)
	border: 1px dashed var(--ti-color-border)
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.55

.toggle
	display: inline-flex
	align-items: center
	gap: var(--ti-space-2)
	min-width: 44px
	min-height: 44px
	padding-inline: var(--ti-space-1)
	color: var(--ti-color-text)
	font-size: var(--ti-font-size-label)
	line-height: 1.4

.segmented
	display: grid
	grid-template-columns: unquote("repeat(auto-fit, minmax(min(100%, 9rem), 1fr))")
	gap: var(--ti-space-2)
	min-inline-size: 0
	margin: 0
	padding: 0
	border: 0

.segment
	display: inline-flex
	align-items: center
	justify-content: flex-start
	gap: var(--ti-space-2)
	min-width: 44px
	min-height: 44px
	padding: var(--ti-space-2)
	border: 0
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-raised)
	color: var(--ti-color-text)
	font: unquote("500 var(--ti-font-size-label) / 1.4 var(--ti-font-sans)")
	text-align: left
	cursor: pointer
	&:disabled
		cursor: default
	transition: background-color var(--demo-motion) var(--ti-motion-easing),
    color var(--demo-motion) var(--ti-motion-easing)
	&:hover
		background-color: var(--ti-well)
	&[aria-pressed="true"]
		background: var(--ti-color-selection)
		color: var(--ti-color-on-selection)
	&:focus-visible
		outline: 2px solid var(--ti-color-focus)
		outline-offset: 2px

.segment__mark
	display: inline-grid
	place-items: center
	flex: none
	width: 1.125rem
	height: 1.125rem
	border: 1px solid currentColor
	border-radius: 0.3rem
	font-size: 0.75rem
	font-weight: 700
	line-height: 1

.motion-demo--reduced
	--demo-motion: 0ms

.motion-stage
	display: grid
	gap: var(--ti-space-3)
	min-width: 0
	padding: var(--ti-space-3)
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-raised)

.motion-stage__head
	display: flex
	flex-wrap: wrap
	align-items: center
	justify-content: space-between
	gap: var(--ti-space-3)
	p
		flex: 1 1 10rem
		min-width: 0
		color: var(--ti-color-text-secondary)
		font-size: var(--ti-font-size-label)
		line-height: 1.55

.notice
	display: flex
	align-items: flex-start
	gap: var(--ti-space-2)
	padding: var(--ti-space-3)
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-surface)
	font-size: var(--ti-font-size-label)
	line-height: 1.55

.notice__mark
	display: inline-grid
	place-items: center
	flex: none
	width: 1.125rem
	height: 1.125rem
	margin-top: 0.1em
	border-radius: 50%
	background: var(--ti-color-success)
	color: var(--ti-color-canvas)
	font-size: 0.6875rem
	font-weight: 700
	line-height: 1

.notice-enter-active, .notice-leave-active
	transition: opacity var(--demo-motion) var(--ti-motion-easing),
    transform var(--demo-motion) var(--ti-motion-easing)

.notice-leave-active
	transition-timing-function: var(--ti-motion-exit)

.notice-enter-from, .notice-leave-to
	opacity: 0
	transform: translateY(-4px)

.motion-demo--reduced
	.notice-enter-active, .notice-leave-active
		transition: none
	.notice-enter-from, .notice-leave-to
		opacity: 1
		transform: none

.motion-demo__foot
	display: grid
	gap: var(--ti-space-2)

.motion-readout
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.5

.feedback
	display: flex
	align-items: flex-start
	gap: var(--ti-space-2)
	min-height: 1.5em
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.5
	&::before
		content: ""
		flex: none
		width: 6px
		height: 6px
		margin-top: 0.45em
		border-radius: 50%
		background: var(--ti-color-accent-text)

.specs
	display: grid
	gap: var(--ti-space-2)
	padding: var(--ti-space-3) 0 0
	border-top: 1px solid var(--ti-color-border-subtle)
	list-style: none
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.55
	li
		position: relative
		padding-left: var(--ti-space-4)
	li::before
		content: ""
		position: absolute
		top: 0.55em
		left: 0
		width: 6px
		height: 6px
		border-radius: 50%
		background: var(--ti-color-border-strong)

@media (max-width: 360px)
	.demo
		padding: var(--ti-space-3)
	.note
		padding: var(--ti-space-3)
	.motion-stage
		padding: var(--ti-space-3)

@media (prefers-reduced-motion: reduce)
	.demo
		--demo-motion: 0ms
	.notice-enter-active, .notice-leave-active
		transition: none
	.notice-enter-from, .notice-leave-to
		opacity: 1
		transform: none
</style>
