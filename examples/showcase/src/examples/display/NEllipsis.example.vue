<script lang="tsx">
import { NEllipsis, NFlex, NPerformantEllipsis, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const letters = ["ferry", "ending", "map"]
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={20} style="max-width: 420px">
			<NFlex vertical size={6}>
				<NText depth="3">{t("examples.NEllipsis.synopsis")}</NText>
				<NEllipsis lineClamp={2} expandTrigger="click" tooltip={false}>
					{t("examples.NEllipsis.synopsisText")}
				</NEllipsis>
			</NFlex>
			<NFlex vertical size={6}>
				<NText depth="3">{t("examples.NEllipsis.letters")}</NText>
				{letters.map((letter) => (
					<NPerformantEllipsis key={letter}>{t(`examples.NEllipsis.subjects.${letter}`)}</NPerformantEllipsis>
				))}
			</NFlex>
		</NFlex>
	)
})
</script>
