<script lang="tsx">
import { NSplit, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const notes = ["suWan", "luChuan"]
	const { t } = useI18n()
	return () => (
		<NSplit
			defaultSize={0.6}
			min={0.35}
			max={0.75}
			class="split"
			v-slots={{
				"1": () => (
					<div class="pane">
						<NText depth="3">{t("examples.NSplit.manuscript")}</NText>
						<NText>{t("examples.NSplit.text")}</NText>
					</div>
				),
				"2": () => (
					<div class="pane notes">
						<NText depth="3">{t("examples.NSplit.notes")}</NText>
						{notes.map((note) => (
							<NText key={note}>{t(`examples.NSplit.list.${note}`)}</NText>
						))}
					</div>
				),
			}}
		/>
	)
})
</script>

<style scoped lang="stylus">
.split
	max-width: 720px
	height: 220px
	overflow: hidden
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-surface)

.pane
	display: flex
	flex-direction: column
	gap: var(--ti-space-2)
	height: 100%
	padding: var(--ti-space-4)
	overflow: auto

.notes
	background: var(--ti-color-surface)
</style>
