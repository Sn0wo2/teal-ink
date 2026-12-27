<script lang="tsx">
import { NBadge, NButton, NFlex } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<NFlex align="center" size={[28, 16]}>
			<NBadge value={12}>
				<NButton>{t("examples.NBadge.letters")}</NButton>
			</NBadge>
			<NBadge value={128} max={99}>
				<NButton>{t("examples.NBadge.comments")}</NButton>
			</NBadge>
			<NBadge dot processing type="info">
				<NButton>{t("examples.NBadge.proofs")}</NButton>
			</NBadge>
			<NBadge value={t("examples.NBadge.new")} type="success">
				<NButton>{t("examples.NBadge.chapter")}</NButton>
			</NBadge>
		</NFlex>
	)
})
</script>
