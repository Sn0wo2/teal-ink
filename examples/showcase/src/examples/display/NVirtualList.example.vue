<script lang="tsx">
import { NText, NVirtualList } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const cities = ["dali", "hangzhou", "chengdu", "xiamen", "harbin"]
	const subscribers = Array.from({ length: 1286 }, (_, index) => {
		return { key: index + 1, city: cities[(index * 7) % cities.length] ?? "dali" }
	})
	const { t } = useI18n()
	return () => (
		<NVirtualList
			items={subscribers}
			itemSize={40}
			style="max-width: 420px; height: 240px"
			v-slots={{
				default: ({ item }: { item: (typeof subscribers)[number] }) => (
					<div class="subscriber">
						<NText>
							{t("examples.NVirtualList.reader", { number: String(item.key).padStart(4, "0") })}
						</NText>
						<NText depth="3">{t(`examples.NVirtualList.cities.${item.city}`)}</NText>
					</div>
				),
			}}
		/>
	)
})
</script>

<style scoped lang="stylus">
.subscriber
	display: flex
	justify-content: space-between
	align-items: center
	box-sizing: border-box
	height: 40px
	padding: 0 var(--ti-space-1)
	border-bottom: 1px solid var(--ti-color-border-subtle)
	font-variant-numeric: tabular-nums
</style>
