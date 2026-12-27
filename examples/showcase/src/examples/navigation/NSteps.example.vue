<script lang="tsx">
import { NButton, NFlex, NStep, NSteps } from "@teal-ink/vue"
import { useMediaQuery } from "@vueuse/core"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const steps = ["draft", "edit", "copyedit", "publish"]
	const current = ref(3)
	const compact = useMediaQuery("(max-width: 600px)")
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={20} style="max-width: 720px">
			<NSteps current={current.value} vertical={compact.value}>
				{steps.map((step) => (
					<NStep
						key={step}
						title={t(`examples.NSteps.${step}.title`)}
						description={t(`examples.NSteps.${step}.description`)}
					/>
				))}
			</NSteps>
			<NFlex>
				<NButton
					size="small"
					disabled={current.value === 1}
					onClick={() => {
						current.value--
					}}
				>
					{t("examples.NSteps.back")}
				</NButton>
				<NButton
					size="small"
					type="primary"
					disabled={current.value > steps.length}
					onClick={() => {
						current.value++
					}}
				>
					{t("examples.NSteps.next")}
				</NButton>
			</NFlex>
		</NFlex>
	)
})
</script>
