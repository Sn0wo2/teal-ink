<script lang="tsx">
import { NButton, NFlex, NImage, NImagePreview, NText } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const show = ref(false)
	const { t } = useI18n()
	return () => (
		<NFlex align="center" size={16}>
			<NImage
				src="./images/landscape.svg"
				alt={t("examples.NImagePreview.alt")}
				width="160"
				height="100"
				objectFit="cover"
				previewDisabled
				style="border-radius: var(--ti-radius-control); overflow: hidden"
			/>
			<NFlex vertical align="start" size={8}>
				<NText>{t("examples.NImagePreview.title")}</NText>
				<NText depth="3">{t("examples.NImagePreview.detail")}</NText>
				<NButton
					size="small"
					onClick={() => {
						show.value = true
					}}
				>
					{t("examples.NImagePreview.open")}
				</NButton>
			</NFlex>
			<NImagePreview v-model:show={show.value} src="./images/landscape.svg" />
		</NFlex>
	)
})
</script>
