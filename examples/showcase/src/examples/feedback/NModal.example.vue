<script lang="tsx">
import { NButton, NFlex, NModal, NP, useMessage } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const message = useMessage()
	const show = ref(false)

	function sendTest() {
		show.value = false
		message.success(t("examples.NModal.sent"))
	}
	return () => (
		<>
			<NButton
				onClick={() => {
					show.value = true
				}}
			>
				{t("examples.NModal.open")}
			</NButton>
			<NModal
				v-model:show={show.value}
				preset="card"
				title={t("examples.NModal.title")}
				bordered={false}
				style="width: min(480px, calc(100vw - 32px))"
				v-slots={{
					footer: () => (
						<NFlex justify="end">
							<NButton
								onClick={() => {
									show.value = false
								}}
							>
								{t("examples.NModal.close")}
							</NButton>
							<NButton type="primary" onClick={sendTest}>
								{t("examples.NModal.sendTest")}
							</NButton>
						</NFlex>
					),
					default: () => <NP class="excerpt">{t("examples.NModal.excerpt")}</NP>,
				}}
			/>
		</>
	)
})
</script>

<style scoped lang="stylus">
.excerpt
	margin: 0
</style>
