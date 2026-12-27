<script lang="tsx">
import { NButton, NCountdown, NFlex, NText } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const active = ref(true)
	const { t } = useI18n()
	return () => (
		<NFlex vertical align="start" size={8}>
			<NText depth="3">{t("examples.NCountdown.label")}</NText>
			<NText class="clock">
				<NCountdown duration={(5 * 3600 + 42 * 60 + 10) * 1000} active={active.value} />
			</NText>
			<NButton
				size="small"
				onClick={() => {
					active.value = !active.value
				}}
			>
				{active.value ? t("examples.NCountdown.pause") : t("examples.NCountdown.resume")}
			</NButton>
		</NFlex>
	)
})
</script>

<style scoped lang="stylus">
.clock
	font-family: var(--ti-font-mono)
	font-size: var(--ti-font-size-heading)
	font-variant-numeric: tabular-nums
</style>
