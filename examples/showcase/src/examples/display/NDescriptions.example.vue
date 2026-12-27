<script lang="tsx">
import { NDescriptions, NDescriptionsItem } from "@teal-ink/vue"
import { useMediaQuery } from "@vueuse/core"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const details = ["author", "editor", "format", "pages", "printRun", "release"]
	const { t } = useI18n()
	const compact = useMediaQuery("(max-width: 480px)")
	return () => (
		<NDescriptions
			title={t("examples.NDescriptions.title")}
			labelPlacement="top"
			column={compact.value ? 2 : 3}
			style="max-width: 640px"
		>
			{details.map((detail) => (
				<NDescriptionsItem key={detail} label={t(`examples.NDescriptions.${detail}.label`)}>
					{t(`examples.NDescriptions.${detail}.value`)}
				</NDescriptionsItem>
			))}
		</NDescriptions>
	)
})
</script>
