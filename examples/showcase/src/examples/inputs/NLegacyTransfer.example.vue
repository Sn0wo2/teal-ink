<script lang="tsx">
import { NLegacyTransfer } from "@teal-ink/vue"
import { defineComponent, computed, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const essays = ["well", "tea", "letters", "bus", "pines", "snow"]
	const value = ref<Array<string | number>>(["well", "letters"])
	const options = computed(() =>
		essays.map((essay) => {
			return { label: t(`examples.NLegacyTransfer.essays.${essay}`), value: essay }
		}),
	)
	return () => (
		<NLegacyTransfer
			v-model:value={value.value}
			options={options.value}
			sourceTitle={t("examples.NLegacyTransfer.drafts")}
			targetTitle={t("examples.NLegacyTransfer.book")}
			filterable
			style="max-width: 100%"
		/>
	)
})
</script>
