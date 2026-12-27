<script lang="tsx">
import { NButton, NSpace, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<NSpace justify="space-between" align="center" size={[16, 12]} style="max-width: 640px">
			<NText depth="3">{t("examples.NSpace.saved")}</NText>
			<NSpace size={8}>
				<NButton quaternary>{t("examples.NSpace.discard")}</NButton>
				<NButton>{t("examples.NSpace.save")}</NButton>
				<NButton type="primary">{t("examples.NSpace.schedule")}</NButton>
			</NSpace>
		</NSpace>
	)
})
</script>
