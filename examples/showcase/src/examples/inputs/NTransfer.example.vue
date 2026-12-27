<script lang="tsx">
import { NTransfer } from "@teal-ink/vue"
import { defineComponent, computed, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const readers = ["chenYu", "hanBo", "daiLin", "fangQiao", "guYan", "shenHe", "yeZhou"]
	const value = ref<Array<string | number>>(["daiLin", "shenHe"])
	const options = computed(() =>
		readers.map((reader) => {
			return { label: t(`examples.NTransfer.readers.${reader}`), value: reader }
		}),
	)
	return () => (
		<NTransfer
			v-model:value={value.value}
			options={options.value}
			sourceTitle={t("examples.NTransfer.source")}
			targetTitle={t("examples.NTransfer.target")}
			sourceFilterable
			style="max-width: 560px; height: 300px"
		/>
	)
})
</script>
