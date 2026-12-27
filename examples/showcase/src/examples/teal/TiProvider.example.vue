<script lang="tsx">
import {
	dateEnUS,
	dateZhCN,
	enUS,
	NFlex,
	NText,
	TiCard,
	type TiColorMode,
	TiProvider,
	TiThemeSwitch,
	zhCN,
} from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { locale, t } = useI18n()
	const mode = ref<TiColorMode>("dark")
	return () => (
		<TiProvider
			v-model:mode={mode.value}
			locale={locale.value === "en" ? enUS : zhCN}
			dateLocale={locale.value === "en" ? dateEnUS : dateZhCN}
		>
			<TiCard
				title={t("examples.TiProvider.title")}
				style="max-width: 440px"
				v-slots={{
					footer: () => (
						<NFlex align="center" justify="space-between">
							<NText depth="3">{t("examples.TiProvider.hint")}</NText>
							<TiThemeSwitch />
						</NFlex>
					),
					default: () => <>{t("examples.TiProvider.body")} </>,
				}}
			/>
		</TiProvider>
	)
})
</script>
