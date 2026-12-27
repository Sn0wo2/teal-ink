<script lang="tsx">
import { NAlert, NFlex } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const alerts = [
		{ key: "review", type: "info" },
		{ key: "scheduled", type: "success" },
		{ key: "queries", type: "warning" },
		{ key: "bounced", type: "error" },
	] as const
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={12} style="max-width: 560px">
			{alerts.map((alert) => (
				<NAlert
					key={alert.key}
					type={alert.type}
					title={t(`examples.NAlert.${alert.key}.title`)}
					closable={alert.type === "success"}
				>
					{t(`examples.NAlert.${alert.key}.content`)}
				</NAlert>
			))}
		</NFlex>
	)
})
</script>
