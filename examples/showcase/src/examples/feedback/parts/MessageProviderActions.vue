<script lang="tsx">
import { NButton, NFlex, useMessage } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const message = useMessage()

	function exportBook() {
		message.loading(t("examples.NMessageProvider.exporting"), {
			duration: 1600,
			onLeave: () => message.success(t("examples.NMessageProvider.exported")),
		})
	}
	return () => (
		<NFlex>
			<NButton onClick={() => message.success(t("examples.NMessageProvider.saved"))}>
				{t("examples.NMessageProvider.save")}
			</NButton>
			<NButton onClick={() => message.info(t("examples.NMessageProvider.editing"))}>
				{t("examples.NMessageProvider.who")}
			</NButton>
			<NButton onClick={() => message.warning(t("examples.NMessageProvider.typos"))}>
				{t("examples.NMessageProvider.spellcheck")}
			</NButton>
			<NButton onClick={exportBook}>{t("examples.NMessageProvider.export")}</NButton>
		</NFlex>
	)
})
</script>
