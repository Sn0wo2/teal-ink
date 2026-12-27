<script lang="tsx">
import { NFlex, NRadio, NRadioButton, NRadioGroup, NText } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const cadence = ref("weekly")
	const format = ref("web")
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={20}>
			<NFlex vertical size={8}>
				<NText depth="3">{t("examples.NRadio.cadence")}</NText>
				<NRadioGroup v-model:value={cadence.value} name={t("examples.NRadio.cadence")}>
					<NFlex size={[20, 8]}>
						{["weekly", "biweekly", "monthly"].map((option) => (
							<NRadio key={option} value={option}>
								{t(`examples.NRadio.cadences.${option}`)}
							</NRadio>
						))}
					</NFlex>
				</NRadioGroup>
			</NFlex>
			<NFlex vertical size={8}>
				<NText depth="3">{t("examples.NRadio.format")}</NText>
				<NRadioGroup v-model:value={format.value} name={t("examples.NRadio.format")}>
					{["web", "epub", "print"].map((option) => (
						<NRadioButton key={option} value={option}>
							{t(`examples.NRadio.formats.${option}`)}
						</NRadioButton>
					))}
				</NRadioGroup>
			</NFlex>
		</NFlex>
	)
})
</script>
