<script lang="tsx">
import { NInfiniteScroll, NText } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const cities = ["dali", "hangzhou", "chengdu", "xiamen", "harbin"]
	const total = 30
	const count = ref(8)

	function loadMore() {
		count.value = Math.min(count.value + 6, total)
	}
	const { t } = useI18n()
	return () => (
		<NInfiniteScroll distance={24} style="max-width: 420px; height: 240px" onLoad={loadMore}>
			{Array.from({ length: count.value }, (_, i) => i + 1).map((index) => (
				<div key={index} class="letter">
					<NText>{t("examples.NInfiniteScroll.letter", { number: index })}</NText>
					<NText depth="3">{t(`examples.NInfiniteScroll.cities.${cities[index % cities.length]}`)}</NText>
				</div>
			))}
			{count.value === total ? (
				<NText depth="3" class="end">
					{t("examples.NInfiniteScroll.end")}
				</NText>
			) : null}
		</NInfiniteScroll>
	)
})
</script>

<style scoped lang="stylus">
.letter
	display: flex
	justify-content: space-between
	gap: var(--ti-space-4)
	padding: var(--ti-space-3) var(--ti-space-1)
	border-bottom: 1px solid var(--ti-color-border-subtle)

.end
	display: block
	padding: var(--ti-space-3) var(--ti-space-1)
	text-align: center
</style>
