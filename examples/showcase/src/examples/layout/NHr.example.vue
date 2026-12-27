<script lang="tsx">
import { NHr, NP } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<div style="max-width: 560px">
			<NP>{t("examples.NHr.closing")}</NP>
			<NHr />
			<NP depth="3">{t("examples.NHr.footer")}</NP>
		</div>
	)
})
</script>
