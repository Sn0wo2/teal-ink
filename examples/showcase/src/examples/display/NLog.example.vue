<script lang="tsx">
import { NLog } from "@teal-ink/vue"
import { defineComponent, computed } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const entries = [
		["08:30:00", "prepare"],
		["08:30:02", "render"],
		["08:30:09", "send"],
		["08:30:11", "bounce"],
		["08:42:30", "opened"],
		["09:15:04", "replies"],
	]
	const lines = computed(() => entries.map(([time, key]) => `[${time}] ${t(`examples.NLog.${key}`)}`))
	return () => <NLog lines={lines.value} rows={6} fontSize={13} style="max-width: 640px" />
})
</script>
