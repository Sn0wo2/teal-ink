<script lang="tsx">
import { NFlex, NRate, NText } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const rating = ref(4)
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={16}>
			<NFlex vertical size={6}>
				<NText depth="3">{t("examples.NRate.yourRating")}</NText>
				<NRate v-model:value={rating.value} clearable />
			</NFlex>
			<NFlex align="center" size={12}>
				<NRate value={4.5} allowHalf readonly size="small" />
				<NText depth="3">{t("examples.NRate.average", { score: "4.6", count: 128 })}</NText>
			</NFlex>
		</NFlex>
	)
})
</script>
