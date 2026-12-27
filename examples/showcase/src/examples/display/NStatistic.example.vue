<script lang="tsx">
import { NFlex, NNumberAnimation, NStatistic } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t, n } = useI18n()
	const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1200
	return () => (
		<NFlex size={[48, 20]}>
			<NStatistic label={t("examples.NStatistic.subscribers")} tabularNums>
				<NNumberAnimation from={1240} to={1286} duration={duration} showSeparator />
			</NStatistic>
			<NStatistic
				label={t("examples.NStatistic.openRate")}
				tabularNums
				v-slots={{
					suffix: () => "%",
					default: () => <NNumberAnimation from={58} to={62} duration={duration} />,
				}}
			/>
			<NStatistic label={t("examples.NStatistic.words")} value={n(18_420)} tabularNums />
		</NFlex>
	)
})
</script>
