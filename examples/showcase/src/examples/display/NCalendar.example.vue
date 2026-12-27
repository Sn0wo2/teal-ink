<script lang="tsx">
import { NCalendar } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const value = ref(new Date(2026, 11, 4).getTime())
	const events: Partial<Record<number, string>> = { 4: "chapter12", 11: "proofs", 18: "chapter13", 23: "ships" }
	const eventOn = (year: number, month: number, date: number) =>
		year === 2026 && month === 12 ? events[date] : undefined
	const { t } = useI18n()
	return () => (
		<NCalendar
			v-model:value={value.value}
			style="max-width: 760px; height: 440px"
			v-slots={{
				default: ({ year, month, date }: { year: number; month: number; date: number }) =>
					eventOn(year, month, date) ? (
						<span class="event">{t(`examples.NCalendar.events.${eventOn(year, month, date)}`)}</span>
					) : null,
			}}
		/>
	)
})
</script>

<style scoped lang="stylus">
.event
	display: block
	overflow: hidden
	color: var(--ti-color-accent-text)
	font-size: var(--ti-font-size-caption)
	white-space: nowrap
	text-overflow: ellipsis
</style>
