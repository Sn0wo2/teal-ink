<script lang="tsx">
import { darkTheme, NConfigProvider, type NDateLocale, NDialogProvider, type NLocale, NMessageProvider } from "naive-ui"
import {
	defineComponent,
	type PropType,
	computed,
	nextTick,
	onBeforeUnmount,
	onMounted,
	provide,
	ref,
	watch,
} from "vue"

import { localeKey, themeKey } from "../context"
import { createThemeOverrides } from "../theme"
import { createCssVariables, type TiColorMode } from "../tokens"
import { setGlobalTheme } from "../utils/global-theme"
import TiLight from "./TiLight.vue"

export default defineComponent({
	name: "TiProvider",
	props: {
		mode: { type: String as PropType<TiColorMode>, default: "light" },
		global: Boolean,
		locale: { type: Object as PropType<NLocale>, required: true },
		dateLocale: { type: Object as PropType<NDateLocale>, required: true },
		styleMountTarget: Object as PropType<ParentNode | null>,
	},
	emits: { "update:mode": (_mode: TiColorMode) => true },
	setup(props, { emit, slots }) {
		const preference = typeof window === "undefined" ? undefined : window.matchMedia("(prefers-color-scheme: dark)")
		const pointer = typeof window === "undefined" ? undefined : window.matchMedia("(pointer: coarse)")
		const coarse = ref(pointer?.matches ?? false)
		const systemEvents = new AbortController()
		const currentMode = ref(props.mode)
		const changing = ref(false)
		const systemDark = ref(preference?.matches ?? false)
		const resolveTheme = (mode: TiColorMode, dark = systemDark.value) =>
			mode === "system" ? (dark ? "dark" : "light") : mode
		const theme = computed(() => resolveTheme(currentMode.value))
		const variables = computed(() => createCssVariables(theme.value))
		const themeOverrides = computed(() => {
			const overrides = createThemeOverrides(theme.value)
			if (coarse.value) overrides.Tree = { nodeHeight: "44px", nodeWrapperPadding: "0px 0px" }
			return overrides
		})
		const owner = Symbol("teal-ink-global-theme")
		let requestedMode = props.mode
		let mounted = false
		let transition: ViewTransition | undefined
		let revision = 0
		async function setMode(next: TiColorMode, trigger?: HTMLElement) {
			requestedMode = next
			const currentRevision = ++revision
			transition?.skipTransition()
			const settle = () => {
				if (currentRevision === revision) changing.value = false
			}
			const update = async () => {
				changing.value = true
				currentMode.value = requestedMode
				systemDark.value = preference?.matches ?? false
				emit("update:mode", requestedMode)
				await nextTick()
			}

			if (
				!props.global ||
				theme.value === resolveTheme(next, preference?.matches ?? false) ||
				typeof window === "undefined" ||
				window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
				typeof document === "undefined" ||
				!document.startViewTransition
			) {
				await update()
				if (typeof requestAnimationFrame === "undefined") settle()
				else requestAnimationFrame(() => requestAnimationFrame(settle))
				return
			}

			const root = document.documentElement
			const rect = trigger?.getBoundingClientRect()
			const contained = rect !== undefined && rect.top >= 0 && rect.bottom <= innerHeight
			const x = contained ? rect.left + rect.width / 2 : innerWidth / 2
			const y = contained ? rect.top + rect.height / 2 : innerHeight / 2
			root.style.setProperty("--ti-theme-origin-x", `${x}px`)
			root.style.setProperty("--ti-theme-origin-y", `${y}px`)
			root.style.setProperty(
				"--ti-theme-radius",
				`${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`,
			)
			root.dataset["tiTransition"] = ""

			const active = document.startViewTransition(update)
			void active.ready.catch(() => {})
			transition = active
			try {
				await active.finished
			} catch {}
			if (transition !== active) return
			transition = undefined
			settle()
			root.removeAttribute("data-ti-transition")
			for (const key of ["origin-x", "origin-y", "radius"]) root.style.removeProperty(`--ti-theme-${key}`)
		}

		provide(themeKey, { mode: currentMode, theme, setMode })
		provide(
			localeKey,
			computed(() => props.locale.name),
		)

		watch(
			() => props.mode,
			(next) => {
				if (next !== requestedMode) void setMode(next)
			},
		)
		watch(
			[theme, () => props.global],
			() => {
				if (mounted) setGlobalTheme(owner, props.global ? theme.value : undefined)
			},
			{ flush: "post" },
		)

		onMounted(() => {
			mounted = true
			if (props.global) setGlobalTheme(owner, theme.value)
			pointer?.addEventListener(
				"change",
				(event) => {
					coarse.value = event.matches
				},
				{ signal: systemEvents.signal },
			)
			preference?.addEventListener(
				"change",
				() => {
					if (requestedMode === "system") void setMode("system")
				},
				{ signal: systemEvents.signal },
			)
		})

		onBeforeUnmount(() => {
			mounted = false
			transition?.skipTransition()
			systemEvents.abort()
			setGlobalTheme(owner)
		})
		return () => (
			<NConfigProvider
				class="ti-provider"
				data-ti-theme={theme.value}
				data-ti-changing={changing.value ? "" : undefined}
				style={variables.value}
				theme={theme.value === "dark" ? darkTheme : null}
				themeOverrides={themeOverrides.value}
				locale={props.locale}
				dateLocale={props.dateLocale}
				styleMountTarget={props.styleMountTarget ?? null}
			>
				<TiLight global={props.global} />
				<NMessageProvider>
					<NDialogProvider>{slots["default"]?.()}</NDialogProvider>
				</NMessageProvider>
			</NConfigProvider>
		)
	},
})
</script>

<style lang="stylus">
:root[data-ti-theme] body
	margin: 0
	background: var(--ti-color-canvas)
	color: var(--ti-color-text)
	font: unquote("var(--ti-font-size-body) / var(--ti-line-height-body) var(--ti-font-sans)")
	-webkit-text-size-adjust: 100%
	-webkit-tap-highlight-color: transparent

.ti-provider
	color: var(--ti-color-text)
	font: unquote("var(--ti-font-size-body) / var(--ti-line-height-body) var(--ti-font-sans)")
	color-scheme: light
	&[data-ti-theme='dark']
		color-scheme: dark
	*, *::before, *::after
		box-sizing: border-box
	:focus-visible
		outline: 2px solid var(--ti-color-focus)
		outline-offset: var(--ti-space-1)
	::selection
		color: var(--ti-color-on-selection)
		background: var(--ti-color-selection)

:where(.ti-provider, :root[data-ti-theme] body) .n-h
	font-family: var(--ti-font-serif)

.ti-provider .n-collapse .n-collapse-item
	.n-collapse-item__header
		min-height: 44px
	.n-collapse-item__content-wrapper .n-collapse-item__content-inner
		padding-block: 0 var(--ti-space-3)

@supports (corner-shape: round)
	:is(.ti-provider, :root[data-ti-theme] body) :is(.n-base-selection, .n-base-selection__border, .n-base-selection__state-border, .n-button, .n-button__border, .n-button__state-border, .n-input, .n-input__border, .n-input__state-border, .n-message, .n-tag, .n-alert, .n-auto-complete-menu, .n-base-select-menu, .n-card, .n-cascader-menu, .n-color-picker, .n-color-picker-panel, .n-date-panel, .n-dialog, .n-dropdown-menu, .n-mention-menu, .n-notification, .n-popover, .n-popselect-menu, .n-time-picker-panel, .n-tree-select-menu, .n-upload-dragger)
		corner-shape: var(--ti-corner-shape)
	:is(.ti-provider, :root[data-ti-theme] body) :is(.n-input--round, .n-tag--round, .n-button--circle)
		corner-shape: round

:is(.ti-provider, :root[data-ti-theme] body) :is(.n-button, .n-button__border, .n-button__state-border, .n-input, .n-input__border, .n-input__state-border, .n-tag, .n-base-selection, .n-base-selection__border, .n-base-selection__state-border, .n-checkbox-box, .n-radio__dot, .n-switch__rail, .n-switch__button, .n-slider-handle, .n-tabs-tab, .n-base-close, .n-base-clear, .n-menu-item-content, .n-dropdown-option-body, .n-base-select-option, .n-pagination-item)
	transition-duration: var(--ti-motion-duration)
	transition-timing-function: var(--ti-motion-easing)

.ti-provider .ti-glass, :root[data-ti-theme] body .ti-glass
	--ti-glass-base: var(--ti-color-raised)
	background-color: var(--ti-glass-base)
	box-shadow: var(--ti-shadow-floating)

:is(.ti-provider, :root[data-ti-theme] body) :is(.n-dropdown-menu, .n-base-select-menu, .n-cascader-menu, .n-tree-select-menu, .n-mention-menu, .n-auto-complete-menu)
	--ti-glass-tint: 94%

@supports (backdrop-filter: blur(1px)) and (background: unquote("color-mix(in srgb, white, transparent)"))
	:is(.ti-provider, :root[data-ti-theme] body) :is(.n-message, .n-notification, .n-dropdown-menu, .n-base-select-menu, .n-cascader-menu, .n-tree-select-menu, .n-mention-menu, .n-auto-complete-menu, .ti-glass)
		background-color: unquote("color-mix(in srgb, var(--ti-glass-base, var(--n-color, var(--ti-color-raised))) var(--ti-glass-tint), transparent)")
		background-image: linear-gradient(to bottom, var(--ti-glass-edge), transparent 8px), linear-gradient(to top, var(--ti-glass-cool), transparent 6px)
		box-shadow: inset 0 1px 0 var(--ti-glass-rim), inset 0 -1px 0 var(--ti-glass-cool), var(--ti-shadow-floating)
		backdrop-filter: blur(var(--ti-glass-blur)) saturate(145%)
		@media (prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active), print
			background-color: var(--ti-glass-base, var(--n-color, var(--ti-color-raised)))
			background-image: none
			backdrop-filter: none
			box-shadow: var(--ti-shadow-floating)
@media (prefers-reduced-transparency: no-preference) and (prefers-contrast: no-preference) and (forced-colors: none)
	:is(.ti-provider, :root[data-ti-theme] body) .n-button:has(> .n-base-wave):not(.n-button--ghost, .n-button--quaternary, .n-button--disabled)
		box-shadow: inset 0 1px 0 var(--ti-glass-rim), inset 0 -1px 0 var(--ti-glass-cool)
		&:active
			box-shadow: inset 0 2px 4px var(--ti-well)
	:is(.ti-provider, :root[data-ti-theme] body) :is(.n-radio-button--checked, .n-switch__button, .n-slider-handle, .ti-theme-switch__indicator, .ti-light[aria-current], .ti-light[aria-pressed='true'], .ti-light[aria-selected='true'])
		box-shadow: inset 0 1px 0 var(--ti-glass-rim), 0 2px 6px var(--ti-well)

:root[data-ti-transition], .ti-provider[data-ti-changing]
	*, *::before, *::after
		transition: none !important

:root[data-ti-transition]
	&::view-transition
		pointer-events: none
	&::view-transition-group(root), &::view-transition-old(root)
		animation: none
		mix-blend-mode: normal
	&::view-transition-new(root)
		animation: ti-theme-reveal var(--ti-motion-theme-duration) var(--ti-motion-easing) both
		mix-blend-mode: normal

@keyframes ti-theme-reveal
	from
		clip-path: circle(0 at var(--ti-theme-origin-x) var(--ti-theme-origin-y))
	to
		clip-path: circle(var(--ti-theme-radius) at var(--ti-theme-origin-x) var(--ti-theme-origin-y))

@media (max-width: 600px)
	:is(.ti-provider, :root[data-ti-theme] body) .n-cascader-menu
		max-width: calc(100vw - 24px)
		.n-cascader-submenu-wrapper
			overflow-x: auto
			overscroll-behavior: contain
		.n-cascader-submenu
			min-width: calc(50vw - 12px)
			flex: 1
		.n-cascader-option
			min-width: 0
			padding-inline-start: var(--ti-space-2)
	:is(.ti-provider, :root[data-ti-theme] body) .n-date-panel
		max-width: calc(100vw - 24px)
		max-height: calc(100dvh - 24px)
		overflow: auto
		overscroll-behavior: contain
		&.n-date-panel--daterange
			max-height: 64dvh
			grid-template-areas: "left-calendar" "right-calendar" "footer" "action"
			.n-date-panel__vertical-divider
				display: none
			.n-date-panel-actions
				position: sticky
				bottom: 0
				background: var(--n-panel-color)
				z-index: 1
	.ti-provider
		.n-calendar-header
			flex-wrap: wrap
			gap: var(--ti-space-2)
		.n-calendar-cell
			padding: var(--ti-space-1)
			min-width: 0
			.n-calendar-date
				flex-direction: column-reverse
				height: auto
				padding-bottom: 0
				font-size: var(--ti-font-size-label)
			.n-calendar-date__date
				margin-left: 0
		.n-transfer, .n-legacy-transfer
			flex-direction: column
			height: auto
			align-items: center
			gap: var(--ti-space-2)
		.n-transfer .n-transfer-list, .n-legacy-transfer .n-legacy-transfer-list
			flex: none
			width: 100%
			height: unquote("clamp(210px, 34dvh, 300px)")
			border-radius: var(--ti-radius-control)
		.n-transfer .n-transfer-list .n-transfer-list__border
			border: 1px solid var(--n-border-color)
		.n-legacy-transfer .n-legacy-transfer-gap
			width: 100%
			flex-direction: row
			gap: var(--ti-space-3)
			.n-button
				margin: 0
				svg
					transform: rotate(90deg)

@media (pointer: coarse)
	.ti-provider
		--ti-control-height: 44px !important
	.ti-provider :is(.n-button, .n-input, .n-input__input-el, .n-base-selection, .n-base-selection-label, .n-base-selection-tags, .n-tag--closable, .n-base-close, .n-base-clear, .n-base-clear__clear, .n-checkbox, .n-radio, .n-tabs-tab)
		min-height: var(--ti-control-height)
	.ti-provider .n-input-group-label
		height: auto
		display: inline-flex
		align-items: center
	.ti-provider .n-base-selection .n-base-suffix
		right: var(--ti-space-4)
	.ti-provider :is(.n-base-close, .n-base-clear, .n-base-clear__clear, .n-checkbox, .n-radio, .n-tabs-tab, .n-tree-node-checkbox)
		min-width: var(--ti-control-height)
	.ti-provider :is(.n-checkbox, .n-radio, .n-base-clear__clear)
		align-items: center
	.ti-provider :is(.n-checkbox:not(.n-checkbox--show-label), .n-radio:not(:has(.n-radio__label)), .n-base-clear__clear)
		justify-content: center
	.ti-provider .n-base-clear__clear
		transform: translate(-50%, -50%) !important
	.ti-provider .n-tag--round.n-tag--closable
		border-radius: var(--ti-radius-pill)

@media (prefers-reduced-motion: reduce)
	:root[data-ti-theme], .ti-provider
		--ti-motion-duration: 0ms !important
		--ti-motion-theme-duration: 0ms !important
		--ti-motion-spring-duration: 0ms !important
		*, *::before, *::after, &::before, &::after, &
			animation: none !important
			transition: none !important
			scroll-behavior: auto !important
		.n-base-clear__clear
			transform: translate(-50%, -50%) !important
	:root[data-ti-transition]::view-transition-new(root)
		animation: none
</style>
