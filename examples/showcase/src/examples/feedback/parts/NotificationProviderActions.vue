<script lang="tsx">
import { NButton, NFlex, useNotification } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const notification = useNotification()

	function replyArrived() {
		const reply = notification.info({
			title: t("examples.NNotificationProvider.replyTitle"),
			content: t("examples.NNotificationProvider.replyContent"),
			meta: t("examples.NNotificationProvider.replyMeta"),
			action: () => (
				<NButton text type="primary" onClick={() => reply.destroy()}>
					{t("examples.NNotificationProvider.markRead")}
				</NButton>
			),
		})
	}

	function backupDone() {
		notification.success({
			title: t("examples.NNotificationProvider.backupTitle"),
			content: t("examples.NNotificationProvider.backupContent"),
			duration: 4000,
			keepAliveOnHover: true,
		})
	}
	return () => (
		<NFlex>
			<NButton onClick={replyArrived}>{t("examples.NNotificationProvider.reply")}</NButton>
			<NButton onClick={backupDone}>{t("examples.NNotificationProvider.backup")}</NButton>
		</NFlex>
	)
})
</script>
