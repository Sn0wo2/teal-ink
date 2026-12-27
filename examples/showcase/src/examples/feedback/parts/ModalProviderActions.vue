<script lang="tsx">
import { NButton, NFlex, useModal } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const modal = useModal()

	function showGuidelines() {
		modal.create({
			preset: "card",
			title: t("examples.NModalProvider.guidelinesTitle"),
			content: t("examples.NModalProvider.guidelinesContent"),
			bordered: false,
			style: { width: "min(480px, calc(100vw - 32px))" },
		})
	}

	function discard() {
		modal.create({
			preset: "dialog",
			type: "warning",
			title: t("examples.NModalProvider.discardTitle"),
			content: t("examples.NModalProvider.discardContent"),
			positiveText: t("examples.NModalProvider.discard"),
			negativeText: t("examples.NModalProvider.keep"),
		})
	}
	return () => (
		<NFlex>
			<NButton onClick={showGuidelines}>{t("examples.NModalProvider.guidelines")}</NButton>
			<NButton onClick={discard}>{t("examples.NModalProvider.discardButton")}</NButton>
		</NFlex>
	)
})
</script>
