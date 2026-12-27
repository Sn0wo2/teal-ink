<script lang="tsx">
import { NAffix, NP, NText } from "@teal-ink/vue"
import { defineComponent, useTemplateRef } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const page = useTemplateRef<HTMLElement>("page")
	const paragraphs = ["dawn", "steps", "coins", "river"]
	const { t } = useI18n()
	return () => (
		<div class="frame">
			<div ref="page" class="page">
				<NText depth="3">{t("examples.NAffix.hint")}</NText>
				<div class="slot">
					{page.value ? (
						<NAffix listenTo={page.value} triggerTop={12} top={12} position="absolute" class="chapter">
							<NText strong>{t("examples.NAffix.chapter")}</NText>
						</NAffix>
					) : null}
				</div>
				{paragraphs.map((paragraph) => (
					<NP key={paragraph}>{t(`examples.NAffix.paragraphs.${paragraph}`)}</NP>
				))}
			</div>
		</div>
	)
})
</script>

<style scoped lang="stylus">
.frame
	position: relative
	max-width: 480px
	overflow: hidden
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-surface)

.page
	height: 240px
	padding: var(--ti-space-4)
	overflow: auto

.slot
	height: 36px
	margin: var(--ti-space-3) 0

.chapter
	display: inline-flex
	align-items: center
	height: 36px
	padding: 0 var(--ti-space-4)
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-pill)
	background: var(--ti-color-raised)

.chapter.n-affix--affixed
	box-shadow: var(--ti-shadow-floating)
</style>
