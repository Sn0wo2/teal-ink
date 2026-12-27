<script lang="tsx">
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(
	(props: { items: string[]; inline?: boolean }) => {
		const { t } = useI18n()
		return () => {
			const list = (
				<ul class="specs">
					{props.items.map((item) => (
						<li key={item}>{item}</li>
					))}
				</ul>
			)
			return props.inline ? (
				list
			) : (
				<details>
					<summary>{t("showcase.checks")}</summary>
					{list}
				</details>
			)
		}
	},
	{ props: ["items", "inline"] },
)
</script>
<style scoped lang="stylus">
.specs
	display: grid
	gap: var(--ti-space-2)
	margin: 0
	padding: var(--ti-space-3) 0 0 var(--ti-space-4)
	border-top: 1px solid var(--ti-color-border-subtle)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	line-height: 1.55
	li::marker
		color: var(--ti-color-border-strong)
</style>
