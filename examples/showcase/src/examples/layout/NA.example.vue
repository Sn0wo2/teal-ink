<script lang="tsx">
import { NA, NP } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { Translation, useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<NP style="max-width: 560px">
			<Translation
				keypath="examples.NA.sentence"
				v-slots={{
					archive: () => (
						<NA {...{ href: "https://example.com/archive", target: "_blank", rel: "noopener" }}>
							{t("examples.NA.archive")}
						</NA>
					),
					preferences: () => (
						<NA {...{ href: "https://example.com/preferences", target: "_blank", rel: "noopener" }}>
							{t("examples.NA.preferences")}
						</NA>
					),
				}}
			/>
		</NP>
	)
})
</script>
