<script lang="tsx">
import { TiButton } from "@teal-ink/vue"
import { defineComponent } from "vue"

export default defineComponent(
	(props: {
		label: string
		options: string[]
		selected: number
		disabled?: boolean
		onSelect: (index: number) => void
	}) =>
		() => (
			<fieldset aria-label={props.label}>
				{props.options.map((option, index) => (
					<TiButton
						key={index}
						round
						disabled={props.disabled ?? false}
						variant={props.selected === index ? "secondary" : "ghost"}
						aria-pressed={props.selected === index}
						onClick={() => props.onSelect(index)}
					>
						<span
							aria-hidden="true"
							style={{ visibility: props.selected === index ? "visible" : "hidden" }}
						>
							✓
						</span>
						{option}
					</TiButton>
				))}
			</fieldset>
		),
	{ props: ["label", "options", "selected", "disabled", "onSelect"] },
)
</script>

<style scoped lang="stylus">
fieldset
	display: flex
	flex-wrap: wrap
	gap: var(--ti-space-1)
	min-width: 0
	margin: 0
	padding: 0
	border: 0
	:deep(.n-button)
		min-height: 44px
</style>
