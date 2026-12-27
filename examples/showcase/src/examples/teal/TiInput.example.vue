<script lang="tsx">
import { NFlex, TiInput } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

import { useTranslatedRef } from "../../utils/composables"

export default defineComponent(() => {
	const { t } = useI18n()
	const title = useTranslatedRef(() => t("examples.TiInput.titleValue"))
	const penName = ref("")
	const note = ref("")
	return () => (
		<NFlex vertical size={20} class="example-field">
			<TiInput
				v-model={title.value}
				label={t("examples.TiInput.title")}
				hint={t("examples.TiInput.titleHint")}
				maxlength={30}
				clearable
			/>
			<TiInput
				v-model={penName.value}
				label={t("examples.TiInput.penName")}
				placeholder={t("examples.TiInput.penNameValue")}
				{...(penName.value.trim() === t("examples.TiInput.penNameValue")
					? { hint: t("examples.TiInput.penNameTaken"), status: "error" as const }
					: penName.value.trim()
						? { status: "success" as const }
						: {})}
			/>
			<TiInput
				v-model={note.value}
				type="textarea"
				label={t("examples.TiInput.note")}
				placeholder={t("examples.TiInput.notePlaceholder")}
			/>
		</NFlex>
	)
})
</script>
