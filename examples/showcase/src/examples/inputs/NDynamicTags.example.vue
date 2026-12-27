<script lang="tsx">
import { NDynamicTags, NFlex, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

import { useTranslatedRef } from "../../utils/composables"

export default defineComponent(() => {
	const { t } = useI18n()
	const keywords = useTranslatedRef(() => [
		t("examples.NDynamicTags.river"),
		t("examples.NDynamicTags.fog"),
		t("examples.NDynamicTags.smallTowns"),
	])
	return () => (
		<NFlex vertical size={8}>
			<NText depth="3">{t("examples.NDynamicTags.label")}</NText>
			<NDynamicTags v-model:value={keywords.value} max={6} />
		</NFlex>
	)
})
</script>
