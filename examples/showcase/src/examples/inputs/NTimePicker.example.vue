<script lang="tsx">
import { NForm, NFormItem, NTimePicker } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const sendAt = ref<number | null>(new Date(2026, 11, 4, 8, 30).getTime())
	const reminderAt = ref<number | null>(new Date(2026, 11, 4, 19, 0).getTime())
	const { t } = useI18n()
	return () => (
		<NForm labelPlacement="top" class="example-field">
			<NFormItem label={t("examples.NTimePicker.sendAt")}>
				<NTimePicker v-model:value={sendAt.value} format="HH:mm" minutes={15} style="width: 100%" />
			</NFormItem>
			<NFormItem label={t("examples.NTimePicker.reminderAt")}>
				<NTimePicker
					v-model:value={reminderAt.value}
					format="h:mm a"
					use-12Hours
					minutes={30}
					style="width: 100%"
				/>
			</NFormItem>
		</NForm>
	)
})
</script>
