<script lang="tsx">
import { NGi, NGrid, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const works = ["ferry", "hills", "zine"]
	const { t } = useI18n()
	return () => (
		<NGrid cols="1 520:3" xGap={12} yGap={12} style="max-width: 900px">
			{works.map((work) => (
				<NGi key={work} class="work">
					<NText depth="3" class="kind">
						{t(`examples.NGrid.${work}.kind`)}
					</NText>
					<span class="title">{t(`examples.NGrid.${work}.title`)}</span>
					<NText depth="3">{t(`examples.NGrid.${work}.status`)}</NText>
				</NGi>
			))}
		</NGrid>
	)
})
</script>

<style scoped lang="stylus">
.work
	display: flex
	flex-direction: column
	gap: var(--ti-space-1)
	padding: var(--ti-space-4)
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-surface)

.kind
	font-family: var(--ti-font-mono)
	font-size: var(--ti-font-size-caption)

.title
	font-family: var(--ti-font-serif)
	font-size: 1.125rem
	line-height: var(--ti-line-height-heading)
</style>
