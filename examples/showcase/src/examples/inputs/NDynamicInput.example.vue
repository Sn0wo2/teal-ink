<script lang="tsx">
import { NDynamicInput, NFlex, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

import { useTranslatedRef } from "../../utils/composables"

export default defineComponent(() => {
	const { t } = useI18n()
	const sources = useTranslatedRef(() => [
		t("examples.NDynamicInput.timetable"),
		t("examples.NDynamicInput.interview"),
	])
	return () => (
		<NFlex vertical size={8} class="example-field">
			<NText depth="3">{t("examples.NDynamicInput.label")}</NText>
			<NDynamicInput
				v-model:value={sources.value}
				max={5}
				placeholder={t("examples.NDynamicInput.placeholder")}
			/>
		</NFlex>
	)
})
</script>
