<script lang="tsx">
import { NTag } from "naive-ui"
import { defineComponent, type PropType } from "vue"

export default defineComponent({
	name: "TiTag",
	props: {
		tone: {
			type: String as PropType<"neutral" | "accent" | "success" | "info" | "warning" | "error">,
			default: "neutral",
		},
		size: { type: String as PropType<"small" | "medium" | "large">, default: "medium" },
		round: { type: Boolean, default: true },
		closable: Boolean,
		disabled: Boolean,
	},
	inheritAttrs: false,
	emits: { close: (_event: MouseEvent) => true },
	setup(props, { attrs, slots, emit }) {
		return () => (
			<NTag
				bordered={false}
				onClose={(event) => emit("close", event)}
				{...attrs}
				type={props.tone === "neutral" ? "default" : props.tone === "accent" ? "primary" : props.tone}
				size={props.size}
				round={props.round}
				closable={props.closable}
				disabled={props.disabled}
				v-slots={slots}
			/>
		)
	},
})
</script>
