<script lang="tsx">
import {
	dateEnUS,
	dateZhCN,
	enUS,
	type NDateLocale,
	type NLocale,
	type TiColorMode,
	TiProvider,
	type TiThemeContext,
	zhCN,
} from "@teal-ink/vue"
import { computed, defineComponent, onBeforeUnmount, type PropType, useHost, type VueElement } from "vue"

import { contexts, ThemeConnection } from "./utils"

export default defineComponent({
	inheritAttrs: false,
	props: {
		mode: { type: String as PropType<TiColorMode>, default: "light" },
		global: Boolean,
		locale: { type: [String, Object] as PropType<"zh-CN" | "en-US" | NLocale>, default: "zh-CN" },
		dateLocale: Object as PropType<NDateLocale>,
	},
	setup(props) {
		const host = useHost() as VueElement & { mode: TiColorMode }
		let theme: TiThemeContext
		const locale = computed(() =>
			typeof props.locale === "string" ? (props.locale === "en-US" ? enUS : zhCN) : props.locale,
		)
		const dateLocale = computed(() => props.dateLocale ?? (locale.value.name === "en-US" ? dateEnUS : dateZhCN))
		contexts.set(host, {
			mode: () => props.mode,
			providerMode: () => theme.theme.value,
			locale: () => locale.value,
			dateLocale: () => dateLocale.value,
			setMode: (value, trigger) => theme.setMode(value, trigger),
		})
		onBeforeUnmount(() => contexts.delete(host))

		return () => (
			<TiProvider
				mode={props.mode}
				global={props.global}
				locale={locale.value}
				dateLocale={dateLocale.value}
				styleMountTarget={host.shadowRoot}
				onUpdate:mode={(value) => {
					if (value === props.mode) return
					host.mode = value
					host.dispatchEvent(
						new CustomEvent("mode-change", { detail: { mode: value }, bubbles: true, composed: true }),
					)
				}}
			>
				<ThemeConnection
					connect={(value) => {
						theme = value
					}}
				>
					<slot />
				</ThemeConnection>
			</TiProvider>
		)
	},
})
</script>
