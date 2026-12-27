<script lang="tsx">
import { NCheckbox, NCheckboxGroup, NFlex } from "@teal-ink/vue"
import { defineComponent, computed, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const steps = ["proofread", "cover", "links", "schedule"]
	const done = ref<Array<string | number>>(["proofread", "cover"])
	const allDone = computed(() => done.value.length === steps.length)
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={12}>
			<NCheckbox
				checked={allDone.value}
				indeterminate={done.value.length > 0 && !allDone.value}
				onUpdate:checked={(checked) => (done.value = checked ? [...steps] : [])}
			>
				{t("examples.NCheckbox.all")}
			</NCheckbox>
			<NCheckboxGroup v-model:value={done.value}>
				<NFlex vertical size={10} style="padding-inline-start: 26px">
					{steps.map((step) => (
						<NCheckbox key={step} value={step} label={t(`examples.NCheckbox.steps.${step}`)} />
					))}
				</NFlex>
			</NCheckboxGroup>
		</NFlex>
	)
})
</script>
