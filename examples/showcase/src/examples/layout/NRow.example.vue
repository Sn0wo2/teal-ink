<script lang="tsx">
import { NCol, NRow, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const specs = [
		{ key: "pages", value: "248" },
		{ key: "trim", value: "130 × 184" },
		{ key: "copies", value: "500" },
	]
	const { t } = useI18n()
	return () => (
		<NRow gutter={[12, 12]} style="max-width: 640px">
			{specs.map((spec) => (
				<NCol key={spec.key} span={8}>
					<div class="spec">
						<span class="value">{spec.value}</span>
						<NText depth="3">{t(`examples.NRow.${spec.key}`)}</NText>
					</div>
				</NCol>
			))}
			<NCol span={24}>
				<NText depth="3">{t("examples.NRow.binding")}</NText>
			</NCol>
		</NRow>
	)
})
</script>

<style scoped lang="stylus">
.spec
	display: flex
	flex-direction: column
	padding-top: var(--ti-space-2)
	border-top: 1px solid var(--ti-color-border-strong)

.value
	font-family: var(--ti-font-serif)
	font-size: 1.25rem
	font-variant-numeric: tabular-nums
</style>
