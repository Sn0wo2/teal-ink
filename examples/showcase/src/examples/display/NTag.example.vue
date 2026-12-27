<script lang="tsx">
import { NFlex, NTag } from "@teal-ink/vue"
import { defineComponent, reactive, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const topics = reactive({ fiction: true, essays: false, poetry: true })
	const showCity = ref(true)
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={16}>
			<NFlex>
				<NTag>{t("examples.NTag.draft")}</NTag>
				<NTag type="info">{t("examples.NTag.review")}</NTag>
				<NTag type="warning">{t("examples.NTag.copyediting")}</NTag>
				<NTag type="success">{t("examples.NTag.published")}</NTag>
				<NTag type="error">{t("examples.NTag.returned")}</NTag>
			</NFlex>
			<NFlex align="center">
				{(Object.keys(topics) as (keyof typeof topics)[]).map((topic) => (
					<NTag key={topic} v-model:checked={topics[topic]} checkable>
						{t(`examples.NTag.topics.${topic}`)}
					</NTag>
				))}
				{showCity.value ? (
					<NTag
						round
						closable
						onClose={() => {
							showCity.value = false
						}}
					>
						{t("examples.NTag.city")}
					</NTag>
				) : null}
			</NFlex>
		</NFlex>
	)
})
</script>
