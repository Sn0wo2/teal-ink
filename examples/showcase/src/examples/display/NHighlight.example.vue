<script lang="tsx">
import { NFlex, NHighlight, NInput } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

import { useTranslatedRef } from "../../utils/composables"

export default defineComponent(() => {
	const { t } = useI18n()
	const query = useTranslatedRef(() => t("examples.NHighlight.query"))
	return () => (
		<NFlex vertical size={12} style="max-width: 520px">
			<NInput v-model:value={query.value} round clearable placeholder={t("examples.NHighlight.placeholder")} />
			<NHighlight
				text={t("examples.NHighlight.passage")}
				patterns={query.value ? [query.value] : []}
				highlightStyle={{
					padding: "0 2px",
					borderRadius: "4px",
					background: "var(--ti-color-selection)",
					color: "var(--ti-color-on-selection)",
				}}
			/>
		</NFlex>
	)
})
</script>
