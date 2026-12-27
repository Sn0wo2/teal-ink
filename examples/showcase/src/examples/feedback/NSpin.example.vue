<script lang="tsx">
import { NButton, NFlex, NSpin, NText, TiCard } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const rendering = ref(true)
	const { t } = useI18n()
	return () => (
		<NFlex vertical align="start" size={16} style="max-width: 420px">
			<NSpin show={rendering.value} description={t("examples.NSpin.rendering")} style="width: 100%">
				<TiCard title={t("examples.NSpin.title")}>
					<NText depth="3">{t("examples.NSpin.details")}</NText>
				</TiCard>
			</NSpin>
			<NButton
				size="small"
				onClick={() => {
					rendering.value = !rendering.value
				}}
			>
				{rendering.value ? t("examples.NSpin.show") : t("examples.NSpin.render")}
			</NButton>
		</NFlex>
	)
})
</script>
