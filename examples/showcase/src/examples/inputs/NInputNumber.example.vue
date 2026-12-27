<script lang="tsx">
import { NForm, NFormItem, NInputNumber } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const copies = ref<number | null>(500)
	const lineHeight = ref<number | null>(1.7)
	const { t } = useI18n()
	return () => (
		<NForm labelPlacement="top" class="example-field">
			<NFormItem label={t("examples.NInputNumber.printRun")}>
				<NInputNumber
					v-model:value={copies.value}
					min={100}
					max={5000}
					step={50}
					style="width: 100%"
					v-slots={{ suffix: () => t("examples.NInputNumber.copies") }}
				/>
			</NFormItem>
			<NFormItem label={t("examples.NInputNumber.lineHeight")}>
				<NInputNumber
					v-model:value={lineHeight.value}
					min={1.2}
					max={2.2}
					step={0.05}
					precision={2}
					style="width: 100%"
				/>
			</NFormItem>
		</NForm>
	)
})
</script>
