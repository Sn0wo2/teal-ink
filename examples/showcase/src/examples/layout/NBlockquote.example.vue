<script lang="tsx">
import { NBlockquote, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<figure class="quote">
			<NBlockquote>{t("examples.NBlockquote.quote")}</NBlockquote>
			<figcaption class="source">
				<NText depth="3">{t("examples.NBlockquote.source")}</NText>
			</figcaption>
		</figure>
	)
})
</script>

<style scoped lang="stylus">
.quote
	max-width: 520px
	margin: 0

.source
	margin-top: var(--ti-space-2)
	padding-left: var(--ti-space-4)
</style>
