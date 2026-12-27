<script lang="tsx">
import { NMarquee } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const quotes = ["daiLin", "hanBo", "shenHe"]
	const { t } = useI18n()
	return () => (
		<NMarquee speed={32} style="max-width: 640px">
			{quotes.map((quote) => (
				<span key={quote} class="quote">
					{t(`examples.NMarquee.quotes.${quote}`)}
				</span>
			))}
		</NMarquee>
	)
})
</script>

<style scoped lang="stylus">
.quote
	padding-inline-end: var(--ti-space-12)
	font-family: var(--ti-font-serif)
	white-space: nowrap
</style>
