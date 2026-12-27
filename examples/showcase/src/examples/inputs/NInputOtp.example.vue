<script lang="tsx">
import { NFlex, NInputOtp, NText, useMessage } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const message = useMessage()
	const code = ref<string[] | null>(["3", "8", "1", "", "", ""])
	return () => (
		<NFlex vertical size={12}>
			<NText depth="3">{t("examples.NInputOtp.hint")}</NText>
			<NInputOtp
				v-model:value={code.value}
				length={6}
				onFinish={() => message.success(t("examples.NInputOtp.verified"))}
			/>
		</NFlex>
	)
})
</script>
