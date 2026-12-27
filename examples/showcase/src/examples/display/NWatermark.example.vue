<script lang="tsx">
import { NP, NWatermark, TiCard, themes, useTiTheme } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { theme } = useTiTheme()
	const { t } = useI18n()
	return () => (
		<NWatermark
			content={t("examples.NWatermark.mark")}
			fontColor={`${themes[theme.value].textSecondary}40`}
			fontSize={14}
			width={200}
			height={120}
			rotate={-18}
			cross
			style="max-width: 560px"
		>
			<TiCard title={t("examples.NWatermark.title")}>
				<NP class="proof">{t("examples.NWatermark.body")}</NP>
			</TiCard>
		</NWatermark>
	)
})
</script>

<style scoped lang="stylus">
.proof
	margin: 0
</style>
