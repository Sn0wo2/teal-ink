<script lang="tsx">
import { NTimeline, NTimelineItem } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const events = [
		{ key: "draft", type: "default", time: "2026-11-20" },
		{ key: "notes", type: "info", time: "2026-11-24" },
		{ key: "copyedit", type: "warning", time: "2026-11-28" },
		{ key: "scheduled", type: "success", time: "2026-12-04 08:30" },
	] as const
	const { t } = useI18n()
	return () => (
		<NTimeline style="max-width: 480px">
			{events.map((event) => (
				<NTimelineItem
					key={event.key}
					type={event.type}
					title={t(`examples.NTimeline.${event.key}.title`)}
					content={t(`examples.NTimeline.${event.key}.content`)}
					time={event.time}
				/>
			))}
		</NTimeline>
	)
})
</script>
