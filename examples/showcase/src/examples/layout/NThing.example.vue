<script lang="tsx">
import { NAvatar, NButton, NFlex, NText, NThing } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<NThing
			contentIndented
			style="max-width: 560px"
			v-slots={{
				avatar: () => (
					<NAvatar round size={40}>
						{t("examples.NThing.initials")}
					</NAvatar>
				),
				header: () => t("examples.NThing.name"),
				"header-extra": () => <NText depth="3">{t("examples.NThing.time")}</NText>,
				description: () => <NText depth="3">{t("examples.NThing.reader")}</NText>,
				action: () => (
					<NFlex size={8}>
						<NButton size="small">{t("examples.NThing.reply")}</NButton>
						<NButton size="small" quaternary>
							{t("examples.NThing.feature")}
						</NButton>
					</NFlex>
				),
				default: () => <> {t("examples.NThing.letter")} </>,
			}}
		/>
	)
})
</script>
