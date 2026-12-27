<script lang="tsx">
import { NButton, NEmpty } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<NEmpty
			description={t("examples.NEmpty.description")}
			style="max-width: 420px"
			v-slots={{ extra: () => <NButton size="small">{t("examples.NEmpty.invite")}</NButton> }}
		/>
	)
})
</script>
