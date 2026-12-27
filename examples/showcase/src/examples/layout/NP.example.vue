<script lang="tsx">
import { NP } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<div style="max-width: 560px">
			<NP>{t("examples.NP.synopsis")}</NP>
			<NP depth="3">{t("examples.NP.schedule")}</NP>
		</div>
	)
})
</script>
