<script lang="tsx">
import { NGradientText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<NGradientText
			class="masthead"
			gradient={{ deg: 90, from: "var(--ti-color-accent-text)", to: "var(--ti-color-support)" }}
		>
			{t("examples.NGradientText.masthead")}
		</NGradientText>
	)
})
</script>

<style scoped lang="stylus">
.masthead
	white-space: normal
	font-family: var(--ti-font-serif)
	font-size: var(--ti-font-size-heading)
	line-height: var(--ti-line-height-heading)
</style>
