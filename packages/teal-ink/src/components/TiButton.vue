<script lang="tsx">
import { NButton } from "naive-ui"
import { defineComponent, type PropType } from "vue"

export default defineComponent({
	name: "TiButton",
	props: {
		variant: { type: String as PropType<"primary" | "secondary" | "ghost" | "text">, default: "secondary" },
		size: { type: String as PropType<"small" | "medium" | "large">, default: "medium" },
		disabled: Boolean,
		loading: Boolean,
		block: Boolean,
		round: Boolean,
		type: { type: String as PropType<"button" | "submit" | "reset">, default: "button" },
	},
	inheritAttrs: false,
	emits: { click: (_event: MouseEvent) => true },
	setup(props, { attrs, slots, emit }) {
		return () => (
			<NButton
				onClick={(event) => emit("click", event)}
				{...attrs}
				type={props.variant === "primary" ? "primary" : "default"}
				secondary={props.variant === "secondary"}
				ghost={props.variant === "ghost"}
				text={props.variant === "text"}
				size={props.size}
				disabled={props.disabled}
				loading={props.loading}
				block={props.block}
				round={props.round}
				attrType={props.type}
				v-slots={slots}
			/>
		)
	},
})
</script>
