<script lang="tsx">
import { NInput } from "naive-ui"
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "vue"
import { defineComponent, type PropType, computed, useId } from "vue"

export default defineComponent({
	name: "TiInput",
	props: {
		id: String,
		modelValue: { type: String, default: "" },
		label: String,
		hint: String,
		placeholder: String,
		type: { type: String as PropType<"text" | "textarea" | "password">, default: "text" },
		size: { type: String as PropType<"small" | "medium" | "large">, default: "medium" },
		disabled: Boolean,
		readonly: Boolean,
		clearable: Boolean,
		status: String as PropType<"success" | "warning" | "error">,
		maxlength: Number,
	},
	inheritAttrs: false,
	emits: {
		"update:modelValue": (_value: string) => true,
		focus: (_event: FocusEvent) => true,
		blur: (_event: FocusEvent) => true,
	},
	setup(props, { attrs, emit }) {
		const generatedId = useId()
		const inputId = computed(() => props.id || generatedId)

		return () => {
			const { class: className, style, ...forwarded } = attrs
			const describedBy =
				[
					typeof forwarded["aria-describedby"] === "string" ? forwarded["aria-describedby"] : undefined,
					props.hint ? `${inputId.value}-hint` : undefined,
				]
					.filter(Boolean)
					.join(" ") || undefined
			const inputProps = {
				...forwarded,
				id: inputId.value,
				"aria-describedby": describedBy,
				"aria-invalid": props.status === "error" ? "true" : forwarded["aria-invalid"],
			} as InputHTMLAttributes & TextareaHTMLAttributes
			return (
				<div class={["ti-input", className]} style={style as import("vue").StyleValue}>
					{props.label ? (
						<label class="ti-input__label" for={inputId.value}>
							{props.label}
						</label>
					) : null}
					<NInput
						value={props.modelValue}
						type={props.type}
						{...{
							...(props.placeholder === undefined ? {} : { placeholder: props.placeholder }),
							...(props.status === undefined ? {} : { status: props.status }),
							...(props.maxlength === undefined ? {} : { maxlength: props.maxlength }),
						}}
						size={props.size}
						disabled={props.disabled}
						readonly={props.readonly}
						clearable={props.clearable}
						inputProps={inputProps}
						onUpdate:value={(event) => emit("update:modelValue", event)}
						onFocus={(event) => emit("focus", event)}
						onBlur={(event) => emit("blur", event)}
					/>
					{props.hint ? (
						<div id={`${inputId.value}-hint`} class="ti-input__hint">
							{props.hint}
						</div>
					) : null}
				</div>
			)
		}
	},
})
</script>

<style scoped lang="stylus">
.ti-input
	display: grid
	gap: var(--ti-space-2)
	&__hint
		color: var(--ti-color-text-secondary)
		font-size: var(--ti-font-size-label)
</style>
