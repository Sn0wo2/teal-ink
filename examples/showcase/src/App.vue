<script lang="tsx">
import { dateEnUS, dateZhCN, enUS, type TiColorMode, TiProvider, zhCN } from "@teal-ink/vue"
import { defineComponent, defineAsyncComponent, onBeforeUnmount, onMounted, ref, watchEffect } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t, locale } = useI18n()
	const params = new URLSearchParams(location.search)
	const initialMode = params.get("theme")
	const mode = ref<TiColorMode>(initialMode === "light" || initialMode === "dark" ? initialMode : "system")
	const preview = params.get("preview")
	const Showcase = defineAsyncComponent(() => import("./Showcase.vue"))
	const StandaloneExample = defineAsyncComponent(() => import("./components/StandaloneExample.vue"))

	watchEffect(() => {
		document.documentElement.lang = locale.value
		document.title = t("app.title")
		document.getElementsByName("description")[0]?.setAttribute("content", t("app.description"))
		try {
			localStorage.setItem("teal-ink-locale", locale.value)
		} catch {}
	})
	const syncAddress = () => {
		const url = new URL(location.href)
		url.searchParams.set("lang", locale.value)
		if (mode.value !== "system" || url.searchParams.has("theme")) url.searchParams.set("theme", mode.value)
		if (url.href !== location.href) history.replaceState(history.state, "", url)
	}
	watchEffect(syncAddress)
	onMounted(() => window.addEventListener("popstate", syncAddress))
	onBeforeUnmount(() => window.removeEventListener("popstate", syncAddress))
	return () => (
		<TiProvider
			v-model:mode={mode.value}
			locale={locale.value === "en" ? enUS : zhCN}
			dateLocale={locale.value === "en" ? dateEnUS : dateZhCN}
			global
		>
			{preview ? <StandaloneExample name={preview} /> : <Showcase />}
		</TiProvider>
	)
})
</script>

<style lang="stylus">
html
	--doc-top: unquote("max(12px, env(safe-area-inset-top))")
	--doc-offset: calc(84px + var(--doc-top))
	scroll-padding-top: var(--doc-offset)
	scrollbar-color: var(--ti-color-border) var(--ti-color-canvas)

html[data-ti-theme]
	background: var(--ti-color-canvas)

body
	min-height: 100vh
	-webkit-font-smoothing: antialiased

.example-field
	width: 100%
	max-width: 420px

.public-icon
	display: block
	width: 100%
	height: 100%
	background: currentColor
	mask-position: center
	mask-size: contain
	mask-repeat: no-repeat
</style>
