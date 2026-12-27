<script lang="tsx">
import { defineComponent } from "vue"

export default defineComponent({
	name: "TiLogo",
	props: { size: { type: [Number, String], default: 42 }, label: { type: String, default: "" } },
	inheritAttrs: false,
	setup(props, { attrs }) {
		return () => (
			<svg
				{...attrs}
				width={props.size}
				height={props.size}
				viewBox="0 0 96 96"
				role={props.label ? "img" : undefined}
				aria-label={props.label || undefined}
				aria-hidden={props.label ? undefined : "true"}
			>
				{props.label ? <title>{props.label}</title> : null}
				<path
					fill="currentColor"
					d={
						"M43 31C34 24 25 20 15 20Q12 20 12 23V64Q12 67 15 67C26 67 35 72 43 80V67C36 61 29 58 22 57V31C30 33 37 37 43 43Z"
					}
				/>
				<path
					fill="var(--ti-logo-accent, currentColor)"
					d="M53 29C61 21 70 16 82 14C86 50 78 70 53 82V68C69 58 75 46 73 29C65 32 59 36 53 42Z"
				/>
			</svg>
		)
	},
})
</script>

<style scoped lang="stylus">
svg
	display: block
</style>
