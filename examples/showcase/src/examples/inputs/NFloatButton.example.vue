<script lang="tsx">
import { NFloatButton, NFloatButtonGroup, NIcon, NP } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const actions = ["note", "bookmark"]
	const { t } = useI18n()
	return () => (
		<div class="reading-page">
			<NP>{t("examples.NFloatButton.excerpt")}</NP>
			<NFloatButtonGroup position="absolute" right={16} bottom={16} shape="square">
				{actions.map((action) => (
					<NFloatButton
						key={action}
						v-slots={{
							description: () => t(`examples.NFloatButton.${action}`),
							default: () => (
								<NIcon>
									<svg aria-hidden="true">
										<use href={`./icons/showcase.svg#${action}`} />
									</svg>
								</NIcon>
							),
						}}
					/>
				))}
			</NFloatButtonGroup>
		</div>
	)
})
</script>

<style scoped lang="stylus">
.reading-page
	position: relative
	max-width: 560px
	height: 200px
	padding: var(--ti-space-5) var(--ti-space-20) var(--ti-space-5) var(--ti-space-5)
	overflow: hidden
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-surface)
	background: var(--ti-color-surface)
</style>
