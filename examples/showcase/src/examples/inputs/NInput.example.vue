<script lang="tsx">
import { NFlex, NInput } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

import { useTranslatedRef } from "../../utils/composables"

export default defineComponent(() => {
	const { t } = useI18n()
	const subject = useTranslatedRef(() => t("examples.NInput.subjectValue"))
	const excerpt = ref("")
	const search = ref("")
	return () => (
		<NFlex vertical size={12} class="example-field">
			<NInput v-model:value={subject.value} placeholder={t("examples.NInput.subject")} clearable />
			<NInput
				v-model:value={excerpt.value}
				type="textarea"
				placeholder={t("examples.NInput.excerpt")}
				maxlength={140}
				showCount
				autosize={{ minRows: 2, maxRows: 5 }}
			/>
			<NInput v-model:value={search.value} round clearable placeholder={t("examples.NInput.search")} />
		</NFlex>
	)
})
</script>
