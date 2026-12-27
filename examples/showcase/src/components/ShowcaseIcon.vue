<script lang="tsx">
import { defineComponent } from "vue"
export default defineComponent(
	(props: { name: string }) => () => (
		<svg width="1em" height="1em" aria-hidden="true">
			<use href={`./icons/showcase.svg#${props.name}`} />
		</svg>
	),
	{ props: ["name"] },
)
</script>
