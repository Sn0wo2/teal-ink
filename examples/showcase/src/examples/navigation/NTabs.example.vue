<script lang="tsx">
import { NFlex, NP, NTabPane, NTabs, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const notes = ["suWan", "luChuan"]
	const versions = ["v4", "v3", "v2"]
	const { t } = useI18n()
	return () => (
		<NTabs defaultValue="text" style="max-width: 560px">
			<NTabPane name="text" tab={t("examples.NTabs.text")}>
				<NP class="prose">{t("examples.NTabs.excerpt")}</NP>
			</NTabPane>
			<NTabPane name="notes" tab={t("examples.NTabs.notes")}>
				<NFlex vertical size={12}>
					{notes.map((note) => (
						<NFlex key={note} vertical size={2}>
							<NText depth="3">{t(`examples.NTabs.notesList.${note}.author`)}</NText>
							<NText>{t(`examples.NTabs.notesList.${note}.text`)}</NText>
						</NFlex>
					))}
				</NFlex>
			</NTabPane>
			<NTabPane name="history" tab={t("examples.NTabs.history")}>
				<NFlex vertical size={8}>
					{versions.map((version) => (
						<NFlex key={version} justify="space-between">
							<NText>{t(`examples.NTabs.versions.${version}.label`)}</NText>
							<NText depth="3">{t(`examples.NTabs.versions.${version}.time`)}</NText>
						</NFlex>
					))}
				</NFlex>
			</NTabPane>
		</NTabs>
	)
})
</script>

<style scoped lang="stylus">
.prose
	margin: 0
</style>
