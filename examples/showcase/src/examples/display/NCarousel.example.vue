<script lang="tsx">
import { NCarousel, NCarouselItem } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const works = ["ferry", "hills", "zine"]
	const { t } = useI18n()
	return () => (
		<NCarousel showArrow draggable dotType="line" style="max-width: 560px; height: 220px">
			{works.map((work) => (
				<NCarouselItem key={work} class="slide">
					<span class="kind">{t(`examples.NCarousel.${work}.kind`)}</span>
					<span class="title">{t(`examples.NCarousel.${work}.title`)}</span>
					<span class="blurb">{t(`examples.NCarousel.${work}.blurb`)}</span>
				</NCarouselItem>
			))}
		</NCarousel>
	)
})
</script>

<style scoped lang="stylus">
.slide
	display: flex
	flex-direction: column
	justify-content: center
	gap: var(--ti-space-2)
	box-sizing: border-box
	height: 100%
	padding: var(--ti-space-6) clamp(var(--ti-space-5), 10%, var(--ti-space-16)) var(--ti-space-10)
	border-radius: var(--ti-radius-surface)
	background: var(--ti-color-surface)

.kind
	color: var(--ti-color-text-secondary)
	font-family: var(--ti-font-mono)
	font-size: var(--ti-font-size-caption)

.title
	font-family: var(--ti-font-serif)
	font-size: var(--ti-font-size-heading)
	line-height: var(--ti-line-height-heading)

.blurb
	color: var(--ti-color-text-secondary)
</style>
