<script lang="tsx">
import { NButton, NFlex, NRadioButton, NRadioGroup, NResult } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const outcomes = ["success", "warning", "error"] as const
	const outcome = ref<(typeof outcomes)[number]>("success")
	const { t } = useI18n()
	return () => (
		<NFlex vertical align="center" size={8}>
			<NRadioGroup v-model:value={outcome.value} size="small" aria-label={t("examples.NResult.label")}>
				{outcomes.map((item) => (
					<NRadioButton key={item} value={item}>
						{t(`examples.NResult.${item}.tab`)}
					</NRadioButton>
				))}
			</NRadioGroup>
			<NResult
				status={outcome.value}
				title={t(`examples.NResult.${outcome.value}.title`)}
				description={t(`examples.NResult.${outcome.value}.description`)}
				style="max-width: 420px"
				v-slots={{ footer: () => <NButton>{t(`examples.NResult.${outcome.value}.action`)}</NButton> }}
			/>
		</NFlex>
	)
})
</script>
