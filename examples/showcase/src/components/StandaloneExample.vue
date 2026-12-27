<script lang="tsx">
import { NEmpty } from "@teal-ink/vue"
import { defineComponent, computed } from "vue"
import { useI18n } from "vue-i18n"

import { examples } from "../examples"

export default defineComponent({
	name: "StandaloneExample",
	props: { name: { type: String, required: true } },
	setup(props) {
		const { t } = useI18n()
		const example = computed(() => examples.find(({ name }) => name === props.name))
		return () => (
			<main class="standalone">
				{example.value ? (
					<example.value.component />
				) : (
					<NEmpty description={t("standalone.missing", { name: props.name })} />
				)}
			</main>
		)
	},
})
</script>

<style scoped lang="stylus">
.standalone
	padding: var(--ti-space-6)
	overflow-x: auto
	@media (max-width: 560px)
		padding: var(--ti-space-3)
</style>
