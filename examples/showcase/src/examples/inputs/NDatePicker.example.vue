<script lang="tsx">
import { NDatePicker, NForm, NFormItem } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const publishOn = ref<number | null>(new Date(2026, 11, 18).getTime())
	const preorder = ref<[number, number] | null>([new Date(2026, 11, 1).getTime(), new Date(2026, 11, 20).getTime()])
	const { t } = useI18n()
	return () => (
		<NForm labelPlacement="top" class="example-field">
			<NFormItem label={t("examples.NDatePicker.publishOn")}>
				<NDatePicker v-model:value={publishOn.value} type="date" style="width: 100%" />
			</NFormItem>
			<NFormItem label={t("examples.NDatePicker.preorder")}>
				<NDatePicker v-model:value={preorder.value} type="daterange" style="width: 100%" />
			</NFormItem>
		</NForm>
	)
})
</script>
