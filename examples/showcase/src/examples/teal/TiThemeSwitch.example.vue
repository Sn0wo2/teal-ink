<script lang="tsx">
import { NFlex, NText, TiThemeSwitch, useTiTheme } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { mode, theme } = useTiTheme()
	const { t } = useI18n()
	return () => (
		<NFlex vertical align="start" size={12}>
			<TiThemeSwitch />
			<NText depth="3">
				{t("examples.TiThemeSwitch.status", {
					mode: t(`examples.TiThemeSwitch.modes.${mode.value}`),
					theme: t(`examples.TiThemeSwitch.modes.${theme.value}`),
				})}
			</NText>
		</NFlex>
	)
})
</script>
