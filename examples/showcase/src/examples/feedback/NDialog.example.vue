<script lang="tsx">
import { NButton, NDialog, NFlex, NModal, NText } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const show = ref(false)
	const live = ref(true)

	function unpublish() {
		live.value = false
		show.value = false
	}
	const { t } = useI18n()
	return () => (
		<NFlex align="center" size={16}>
			<NText aria-live="polite">{live.value ? t("examples.NDialog.live") : t("examples.NDialog.hidden")}</NText>
			{live.value ? (
				<NButton
					onClick={() => {
						show.value = true
					}}
				>
					{t("examples.NDialog.open")}
				</NButton>
			) : (
				<NButton
					type="primary"
					onClick={() => {
						live.value = true
					}}
				>
					{t("examples.NDialog.republish")}
				</NButton>
			)}
			<NModal v-model:show={show.value}>
				<NDialog
					type="warning"
					title={t("examples.NDialog.title")}
					content={t("examples.NDialog.content")}
					positiveText={t("examples.NDialog.confirm")}
					negativeText={t("examples.NDialog.cancel")}
					style="width: min(440px, calc(100vw - 32px))"
					onPositiveClick={unpublish}
					onNegativeClick={() => {
						show.value = false
					}}
					onClose={() => {
						show.value = false
					}}
				/>
			</NModal>
		</NFlex>
	)
})
</script>
