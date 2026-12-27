<script lang="tsx">
import { NForm, NFormItem, NSlider } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const lineHeight = ref(1.7)
	const sample = ref<[number, number]>([12, 48])
	const { t } = useI18n()
	return () => (
		<NForm labelPlacement="top" class="example-field">
			<NFormItem label={t("examples.NSlider.lineHeight")}>
				<NSlider
					v-model:value={lineHeight.value}
					min={1.4}
					max={2}
					step={0.1}
					marks={{ 1.4: "1.4", 1.7: "1.7", 2: "2.0" }}
				/>
			</NFormItem>
			<NFormItem label={t("examples.NSlider.samplePages")}>
				<NSlider
					v-model:value={sample.value}
					range
					min={1}
					max={248}
					formatTooltip={(page: number) => t("examples.NSlider.page", { page })}
				/>
			</NFormItem>
		</NForm>
	)
})
</script>
