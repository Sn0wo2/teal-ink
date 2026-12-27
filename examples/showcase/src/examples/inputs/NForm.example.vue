<script lang="tsx">
import { type FormRules, NButton, NForm, NFormItem, NInput, useMessage } from "@teal-ink/vue"
import { defineComponent, computed, ref, useTemplateRef } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const message = useMessage()
	const form = useTemplateRef<import("@teal-ink/vue").FormInst>("form")
	const pitch = ref({ title: "", email: "", summary: "" })
	const rules = computed<FormRules>(() => {
		return {
			title: { required: true, message: t("examples.NForm.titleRequired"), trigger: "blur" },
			email: {
				required: true,
				type: "email",
				message: t("examples.NForm.emailInvalid"),
				trigger: ["input", "blur"],
			},
		}
	})

	async function submit() {
		try {
			await form.value?.validate()
			message.success(t("examples.NForm.sent"))
		} catch {
			message.warning(t("examples.NForm.checkFields"))
		}
	}
	return () => (
		<NForm ref="form" model={pitch.value} rules={rules.value} class="example-field">
			<NFormItem label={t("examples.NForm.title")} path="title">
				<NInput v-model:value={pitch.value.title} placeholder={t("examples.NForm.titlePlaceholder")} />
			</NFormItem>
			<NFormItem label={t("examples.NForm.email")} path="email">
				<NInput
					v-model:value={pitch.value.email}
					placeholder="you@example.com"
					inputProps={{ type: "email" }}
				/>
			</NFormItem>
			<NFormItem label={t("examples.NForm.summary")} path="summary">
				<NInput
					v-model:value={pitch.value.summary}
					type="textarea"
					maxlength={280}
					showCount
					autosize={{ minRows: 2 }}
				/>
			</NFormItem>
			<NButton type="primary" onClick={submit}>
				{t("examples.NForm.submit")}
			</NButton>
		</NForm>
	)
})
</script>
