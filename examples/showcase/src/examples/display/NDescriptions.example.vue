<script lang="tsx">
import { NDescriptions, NDescriptionsItem } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const details = ["author", "editor", "format", "pages", "printRun", "release"]
	const { t } = useI18n()
	return () => (
		<NDescriptions
			title={t("examples.NDescriptions.title")}
			labelPlacement="top"
			column={3}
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
