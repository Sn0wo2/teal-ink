<script lang="tsx">
import { NFlex, NQrCode, NText, palette } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { ink, paper } = palette
	const { t } = useI18n()
	return () => (
		<NFlex align="center" size={20}>
			<NQrCode
				value="https://northbank.example/subscribe"
				size={120}
				padding={12}
				color={ink}
				backgroundColor={paper}
				style="border-radius: var(--ti-radius-control)"
			/>
			<NFlex vertical size={4} style="max-width: 240px">
				<NText>{t("examples.NQrCode.title")}</NText>
				<NText depth="3">{t("examples.NQrCode.detail")}</NText>
			</NFlex>
		</NFlex>
	)
})
</script>
