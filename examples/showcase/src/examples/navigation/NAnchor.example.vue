<script lang="tsx">
import { NAnchor, NAnchorLink, NFlex, NH3, NP } from "@teal-ink/vue"
import { defineComponent, useId } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const id = useId()
	const essays = ["well", "tea", "pines", "snow"]
	const { t } = useI18n()
	return () => (
		<NFlex size={24} wrap={false} style="max-width: 640px">
			<NAnchor offsetTarget={`#${id}-letters`} bound={24} ignoreGap style="flex: none">
				{essays.map((essay) => (
					<NAnchorLink key={essay} title={t(`examples.NAnchor.${essay}.title`)} href={`#${id}-${essay}`} />
				))}
			</NAnchor>
			<div id={`${id}-letters`} class="letters">
				{essays.map((essay) => (
					<section id={`${id}-${essay}`} key={essay}>
						<NH3 class="heading">{t(`examples.NAnchor.${essay}.title`)}</NH3>
						<NP>{t(`examples.NAnchor.${essay}.body`)}</NP>
					</section>
				))}
			</div>
		</NFlex>
	)
})
</script>

<style scoped lang="stylus">
.letters
	flex: 1
	min-width: 0
	height: 240px
	overflow: auto

.letters section:last-child
	min-height: 100%

.heading
	margin: 0 0 var(--ti-space-2)
</style>
