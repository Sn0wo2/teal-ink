<script lang="tsx">
import { NFlex, NPagination, NText } from "@teal-ink/vue"
import { defineComponent, computed, ref, watch } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t, n } = useI18n()
	const total = 1286
	const page = ref(3)
	const pageSize = ref(20)
	const range = computed(() => {
		return {
			from: n((page.value - 1) * pageSize.value + 1),
			to: n(Math.min(page.value * pageSize.value, total)),
			total: n(total),
		}
	})

	watch(pageSize, (size) => {
		page.value = Math.min(page.value, Math.ceil(total / size))
	})
	return () => (
		<NFlex vertical size={12}>
			<NText depth="3">{t("examples.NPagination.range", range.value)}</NText>
			<NPagination
				v-model:page={page.value}
				v-model:pageSize={pageSize.value}
				itemCount={total}
				pageSizes={[20, 50, 100]}
				pageSlot={7}
				showSizePicker
				style="flex-wrap: wrap; row-gap: 8px"
			/>
		</NFlex>
	)
})
</script>
