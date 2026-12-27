<script lang="tsx">
import { NFlex, NTab, NTabs, NText } from "@teal-ink/vue"
import { defineComponent, computed, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const filters = ["all", "draft", "scheduled", "published"]
	const pieces = [
		{ key: "ferry13", status: "draft" },
		{ key: "tea", status: "draft" },
		{ key: "ferry12", status: "scheduled" },
		{ key: "pines", status: "published" },
		{ key: "foreword", status: "published" },
	]
	const filter = ref("all")
	const visible = computed(() =>
		filter.value === "all" ? pieces : pieces.filter((piece) => piece.status === filter.value),
	)
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={12} style="max-width: 420px">
			<NTabs v-model:value={filter.value} type="segment">
				{filters.map((name) => (
					<NTab key={name} name={name}>
						{t(`examples.NTab.filters.${name}`)}
					</NTab>
				))}
			</NTabs>
			{visible.value.map((piece) => (
				<div key={piece.key} class="piece">
					<NText>{t(`examples.NTab.pieces.${piece.key}`)}</NText>
					<NText depth="3">{t(`examples.NTab.statuses.${piece.status}`)}</NText>
				</div>
			))}
		</NFlex>
	)
})
</script>

<style scoped lang="stylus">
.piece
	display: flex
	justify-content: space-between
	gap: var(--ti-space-4)
	padding: var(--ti-space-2) var(--ti-space-1)
	border-bottom: 1px solid var(--ti-color-border-subtle)
</style>
