<script lang="tsx">
import { NFlex, TiButton, TiTag } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const showTopic = ref(true)
	const { t } = useI18n()
	return () => (
		<NFlex align="center">
			<TiTag>{t("examples.TiTag.draft")}</TiTag>
			<TiTag tone="accent">{t("examples.TiTag.featured")}</TiTag>
			<TiTag tone="success">{t("examples.TiTag.published")}</TiTag>
			<TiTag tone="info">{t("examples.TiTag.inReview")}</TiTag>
			<TiTag tone="warning">{t("examples.TiTag.needsSources")}</TiTag>
			<TiTag tone="error">{t("examples.TiTag.returned")}</TiTag>
			{showTopic.value ? (
				<TiTag
					closable
					onClose={() => {
						showTopic.value = false
					}}
				>
					{t("examples.TiTag.topic")}
				</TiTag>
			) : (
				<TiButton variant="text" onClick={() => (showTopic.value = true)}>
					{t("examples.TiTag.restore")}
				</TiButton>
			)}
		</NFlex>
	)
})
</script>
