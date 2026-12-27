<script lang="tsx">
import { NButton, NFlex, useLoadingBar } from "@teal-ink/vue"
import { defineComponent, onBeforeUnmount } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const loadingBar = useLoadingBar()
	let timer: number | undefined

	function load(outcome: "finish" | "error") {
		window.clearTimeout(timer)
		loadingBar.start()
		timer = window.setTimeout(() => loadingBar[outcome](), outcome === "finish" ? 1200 : 800)
	}

	onBeforeUnmount(() => window.clearTimeout(timer))
	const { t } = useI18n()
	return () => (
		<NFlex>
			<NButton onClick={() => load("finish")}>{t("examples.NLoadingBarProvider.open")}</NButton>
			<NButton onClick={() => load("error")}>{t("examples.NLoadingBarProvider.missing")}</NButton>
		</NFlex>
	)
})
</script>
