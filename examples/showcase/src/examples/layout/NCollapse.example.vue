<script lang="tsx">
import { NCollapse, NCollapseItem, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const questions = ["schedule", "archive", "shipping"]
	const { t } = useI18n()
	return () => (
		<NCollapse accordion defaultExpandedNames="schedule" style="max-width: 560px">
			{questions.map((question) => (
				<NCollapseItem key={question} name={question} title={t(`examples.NCollapse.${question}.title`)}>
					<NText>{t(`examples.NCollapse.${question}.answer`)}</NText>
				</NCollapseItem>
			))}
		</NCollapse>
	)
})
</script>
