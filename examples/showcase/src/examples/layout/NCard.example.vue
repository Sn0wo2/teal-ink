<script lang="tsx">
import { NButton, NCard, NFlex, NTag, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<NCard
			title={t("examples.NCard.title")}
			segmented={{ content: true }}
			style="max-width: 480px"
			v-slots={{
				"header-extra": () => (
					<NTag size="small" bordered={false}>
						{t("examples.NCard.status")}
					</NTag>
				),
				action: () => (
					<NFlex justify="end">
						<NButton>{t("examples.NCard.sample")}</NButton>
						<NButton type="primary">{t("examples.NCard.reserve")}</NButton>
					</NFlex>
				),
				default: () => (
					<NFlex vertical size={8}>
						<NText>{t("examples.NCard.description")}</NText>
						<NText depth="3">{t("examples.NCard.specs")}</NText>
					</NFlex>
				),
			}}
		/>
	)
})
</script>
