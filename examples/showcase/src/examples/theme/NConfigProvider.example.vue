<script lang="tsx">
import { createThemeOverrides, NAlert, NButton, NConfigProvider, NFlex, NP, TiButton, useTiTheme } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { theme } = useTiTheme()
	const { t } = useI18n()
	return () => (
		<NConfigProvider preflightStyleDisabled themeOverrides={createThemeOverrides(theme.value)}>
			<NFlex vertical size={16} style="max-width: 560px">
				<NP>{t("examples.NConfigProvider.description")}</NP>
				<NFlex align="center">
					<TiButton variant="primary">{t("examples.NConfigProvider.publish")}</TiButton>
					<NButton secondary>{t("examples.NConfigProvider.later")}</NButton>
				</NFlex>
				<NAlert type="success" title={t("examples.NConfigProvider.saved")} bordered={false}>
					{t("examples.NConfigProvider.savedDetail")}
				</NAlert>
			</NFlex>
		</NConfigProvider>
	)
})
</script>
