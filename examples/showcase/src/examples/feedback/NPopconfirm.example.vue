<script lang="tsx">
import { NButton, NFlex, NPopconfirm, NText } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const hidden = ref(false)
	const { t } = useI18n()
	return () => (
		<NFlex vertical align="start" size={12} style="max-width: 420px">
			<NFlex vertical size={2} aria-live="polite">
				{hidden.value ? (
					<NText depth="3">{t("examples.NPopconfirm.hidden")}</NText>
				) : (
					<>
						<NText depth="3">{t("examples.NPopconfirm.reader")}</NText>
						<NText>{t("examples.NPopconfirm.comment")}</NText>
					</>
				)}
			</NFlex>
			{hidden.value ? (
				<NButton
					size="small"
					onClick={() => {
						hidden.value = false
					}}
				>
					{t("examples.NPopconfirm.undo")}
				</NButton>
			) : (
				<NPopconfirm
					positiveText={t("examples.NPopconfirm.confirm")}
					negativeText={t("examples.NPopconfirm.cancel")}
					onPositiveClick={() => {
						hidden.value = true
					}}
					v-slots={{
						trigger: () => <NButton size="small">{t("examples.NPopconfirm.hide")}</NButton>,
						default: () => <> {t("examples.NPopconfirm.question")}</>,
					}}
				/>
			)}
		</NFlex>
	)
})
</script>
