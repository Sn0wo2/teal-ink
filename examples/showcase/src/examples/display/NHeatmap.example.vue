<script lang="tsx">
import { NFlex, NHeatmap, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const activity = Array.from({ length: 84 }, (_, day) => {
		return {
			timestamp: new Date(2026, 8, 7 + day).getTime(),
			value: day % 7 === 6 ? 0 : (day * 7 + Math.floor(day / 7) * 3) % 5,
		}
	})
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={12}>
			<NText depth="3">{t("examples.NHeatmap.label")}</NText>
			<NHeatmap data={activity} tooltip />
		</NFlex>
	)
})
</script>
