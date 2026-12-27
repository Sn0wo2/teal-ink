<script lang="tsx">
import { NCard } from "naive-ui"
import { defineComponent, type PropType } from "vue"

export default defineComponent({
	name: "TiCard",
	props: {
		title: String,
		raised: Boolean,
		size: { type: String as PropType<"small" | "medium" | "large">, default: "medium" },
	},
	inheritAttrs: false,
	setup(props, { attrs, slots }) {
		return () => (
			<NCard
				bordered={false}
				{...{ ...attrs, ...(props.title === undefined ? {} : { title: props.title }) }}
				class={["ti-card", { "ti-glass": props.raised }]}
				style={props.raised ? undefined : { backgroundColor: "var(--ti-color-surface)" }}
				size={props.size}
				v-slots={slots}
			/>
		)
	},
})
</script>
