<script lang="tsx">
import { NButton, NFlex, NPopselect, NText } from "@teal-ink/vue"
import { defineComponent, computed, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const audience = ref("subscribers")
	const options = computed(() =>
		["everyone", "subscribers", "earlyReaders"].map((value) => {
			return { value, label: t(`examples.NPopselect.audiences.${value}`) }
		}),
	)
	return () => (
		<NFlex align="center" size={12}>
			<NText depth="3">{t("examples.NPopselect.label")}</NText>
			<NPopselect v-model:value={audience.value} options={options.value} trigger="click">
				<NButton>{t(`examples.NPopselect.audiences.${audience.value}`)}</NButton>
			</NPopselect>
		</NFlex>
	)
})
</script>
