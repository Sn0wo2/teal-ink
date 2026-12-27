<script lang="tsx">
import { NButton, NCollapseTransition, NFlex } from "@teal-ink/vue"
import { defineComponent, ref, useId } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const id = useId()
	const open = ref(false)
	const beats = ["dawn", "steps", "river", "bell"]
	const { t } = useI18n()
	return () => (
		<NFlex vertical align="start" size={12} style="max-width: 480px">
			<NButton
				aria-expanded={open.value}
				aria-controls={id}
				onClick={() => {
					open.value = !open.value
				}}
			>
				{open.value ? t("examples.NCollapseTransition.hide") : t("examples.NCollapseTransition.show")}
			</NButton>
			<NCollapseTransition show={open.value} displayDirective="show">
				<ol id={id} class="outline">
					{beats.map((beat) => (
						<li key={beat}>{t(`examples.NCollapseTransition.beats.${beat}`)}</li>
					))}
				</ol>
			</NCollapseTransition>
		</NFlex>
	)
})
</script>

<style scoped lang="stylus">
.outline
	margin: 0
	padding: var(--ti-space-4) var(--ti-space-4) var(--ti-space-10)
	border-radius: var(--ti-radius-surface)
	background: var(--ti-color-surface)
</style>
