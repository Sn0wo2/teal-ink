<script setup lang="ts">
import { getCurrentInstance, onMounted, watch } from "vue"

import { foundations } from "../tokens"

const props = defineProps<{ global: boolean }>()
const instance = getCurrentInstance()
const rows =
	".ti-light-row, .n-submenu, [role=option], [role=menuitem], [role=listitem], [role=treeitem], .n-list-item, .n-dropdown-option-body, .n-base-select-option, .n-menu-item-content, .n-tree-node-content, .n-transfer-list-item, .n-legacy-transfer-list-item, .n-cascader-option, .n-time-picker-col__item, .n-anchor-link__title, .n-data-table-tr, .n-table tbody tr"
const lists = `${rows}, .n-tree, .n-list, .n-dropdown-menu, .n-base-select-menu, .n-tree-select-menu, [role=listbox], [role=tree]`
const targets = [
	lists,
	".ti-light, .ti-glass, button, a[href], summary, select, [contenteditable=true]",
	"input:not(.n-input *, .n-base-selection *, .n-checkbox *, .n-radio *, [type=hidden]), textarea:not(.n-input *)",
	"[role=button], [role=link], [role=tab], [role=switch], [role=slider], [role=checkbox], [role=radio], [role=combobox]",
	".n-button, .n-a, .n-base-close, .n-base-clear, .n-float-button, .n-float-button-group, .n-back-top, .n-breadcrumb-item--clickable .n-breadcrumb-item__link",
	".n-input, .n-base-selection, .n-checkbox, .n-radio, .n-radio-button, .n-switch, .n-color-picker, .n-upload-dragger, .n-date-panel-date, .n-date-panel-month, .n-date-panel-year",
	".n-slider, .n-rate, .n-rate__item, .n-tabs-tab, .n-pagination-item, .n-tree-node-switcher, .n-collapse-item__header, .n-calendar-cell, .n-data-table-th",
	".n-element, .n-card, .n-tag, .n-alert, .n-dialog, .n-drawer, .n-message, .n-notification, .n-popover",
	".n-carousel__slide, .n-carousel__dot, .n-carousel__arrow, .n-image, .n-ellipsis, .n-avatar, .n-thing, .n-step, .n-timeline-item, .n-progress, .n-statistic",
].join(", ")

onMounted(() => {
	const anchor = instance?.vnode.el
	const host = anchor instanceof Node && anchor.parentElement
	if (!(host instanceof HTMLElement)) return
	const steady = matchMedia(
		"(prefers-reduced-motion: reduce), (prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)",
	)
	watch(
		() => props.global,
		(global, _, cleanup) => {
			const scope = global ? document : host
			const controller = new AbortController()
			const options = { signal: controller.signal, passive: true }
			const lights = new Set<{
				surface: Element
				edge: string
				light: HTMLElement
				fade: Animation
				visible: boolean
			}>()
			const root = host.getRootNode()
			const layer = root instanceof ShadowRoot ? root : document.body
			const duration = parseFloat(foundations.motionDuration)
			let frame = 0
			let target: Element | null = null
			let x = 0,
				y = 0
			const hide = (item: { fade: Animation; visible: boolean }) => {
				if (item.visible) item.fade.reverse()
				item.visible = false
			}
			const clear = () => {
				cancelAnimationFrame(frame)
				target = null
				frame = 0
				lights.forEach(hide)
			}
			const paint = () => {
				frame = 0
				if (!target?.isConnected) return clear()
				const owner = target.closest(".ti-provider")
				if (owner && owner !== host) return clear()
				const control = target.closest(targets)
				if (
					!control ||
					control.closest(
						":disabled, [aria-disabled=true], [class*='--disabled'], .n-button--loading, .n-input:focus-within, .n-input--readonly, [readonly], [inert]",
					)
				)
					return clear()
				const pane = control.parentElement?.closest(".ti-glass")
				for (const item of lights) {
					if (item.surface !== control && item.surface !== pane) hide(item)
				}
				for (const surface of [control, pane]) {
					if (!surface) continue
					const rect = surface.getBoundingClientRect()
					const left = x - rect.left,
						right = rect.right - x,
						top = y - rect.top,
						bottom = rect.bottom - y
					const nearest = Math.min(left, right, top, bottom)
					const list = surface.matches(lists) || surface.matches("nav, ul, ol, [role=list], [role=menu]")
					const edge =
						list || nearest === left
							? "left"
							: nearest === right
								? "right"
								: nearest === top
									? "top"
									: "bottom"
					const vertical = edge === "left" || edge === "right"
					let active
					for (const item of lights) {
						if (item.surface !== surface) continue
						if (item.edge === edge) active = item
						else hide(item)
					}
					const light = active?.light ?? document.createElement("span")
					if (active) {
						if (!active.visible) active.fade.reverse()
						active.visible = true
					} else {
						light.className = "ti-reflection"
						light.setAttribute("aria-hidden", "true")
						layer.append(light)
						if (surface.closest("dialog[open]") && light.showPopover) {
							light.popover = "manual"
							light.showPopover()
						}
						const fade = light.animate([{ opacity: 0 }, { opacity: 1 }], {
							duration,
							easing: "ease-in-out",
						})
						const item = { surface, edge, light, fade, visible: true }
						fade.onfinish = () => {
							if (!item.visible) {
								light.remove()
								lights.delete(item)
							}
						}
						lights.add(item)
					}
					const px = vertical ? (edge === "left" ? rect.left : rect.right) : x
					const py = vertical ? y : edge === "top" ? rect.top : rect.bottom
					light.style.transform = `translate3d(${Math.round(px)}px,${Math.round(py)}px,0) translate(-50%,-50%) rotate(${vertical ? 90 : 0}deg)`
				}
			}
			scope.addEventListener(
				"pointermove",
				(event) => {
					if (!(event instanceof PointerEvent) || event.pointerType !== "mouse" || steady.matches) return
					target = event.target instanceof Element ? event.target : null
					x = event.clientX
					y = event.clientY
					if (!frame) frame = requestAnimationFrame(paint)
				},
				options,
			)
			scope.addEventListener("pointerleave", clear, options)
			scope.addEventListener("focusin", clear, options)
			scope.addEventListener("close", clear, { ...options, capture: true })
			document.addEventListener("scroll", clear, { ...options, capture: true })
			window.addEventListener("blur", clear, options)
			steady.addEventListener("change", clear, options)
			cleanup(() => {
				controller.abort()
				cancelAnimationFrame(frame)
				for (const { light } of lights) light.remove()
			})
		},
		{ immediate: true },
	)
})
</script>

<template></template>

<style lang="stylus">
:where(.ti-provider, :root[data-ti-theme] body) :where(.ti-light, .ti-theme-switch__option)
	transition-property: background-color, color, box-shadow
	transition-duration: var(--ti-motion-duration)
	transition-timing-function: var(--ti-motion-easing)

.ti-reflection
	position: fixed
	inset: 0 auto auto 0
	margin: 0
	padding: 0
	border: 0
	transition: transform calc(var(--ti-motion-duration, 160ms) / 2) ease-out
	width: 112px
	height: 44px
	z-index: 2147483647
	pointer-events: none
	background: url("../reflection.png") center / 100% 100% no-repeat
	@media (prefers-reduced-motion: reduce), (prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active), print
		display: none
</style>
