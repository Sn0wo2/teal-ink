<script lang="tsx">
import { NButton, NFlex, NText, NTooltip } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<NFlex align="center" size={16}>
			<NTooltip
				v-slots={{
					trigger: () => <NText class="hint">{t("examples.NTooltip.readingTime")}</NText>,
					default: () => <> {t("examples.NTooltip.readingTimeTip")}</>,
				}}
			/>
			<NTooltip
				placement="bottom"
				v-slots={{
					trigger: () => (
						<span>
							<NButton type="primary" disabled>
								{t("examples.NTooltip.publish")}
							</NButton>
						</span>
					),
					default: () => <> {t("examples.NTooltip.publishTip")}</>,
				}}
			/>
		</NFlex>
	)
})
</script>

<style scoped lang="stylus">
.hint
	text-decoration: underline dotted
	text-underline-offset: 0.25em
	cursor: help
</style>
