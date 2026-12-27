<script lang="tsx">
import { NSkeleton, TiButton } from "@teal-ink/vue"
import { defineAsyncComponent, defineComponent } from "vue"
import { useI18n } from "vue-i18n"

const AsyncPlaceholder = defineComponent({
	inheritAttrs: false,
	props: { error: Error },
	setup(props) {
		const { t } = useI18n()
		return () =>
			props.error ? (
				<div role="alert">
					<TiButton onClick={() => location.reload()}>{t("common.reload")}</TiButton>
				</div>
			) : (
				<div class="placeholder" role="status" aria-busy="true" aria-label={t("common.loading")}>
					<NSkeleton text width="42%" />
					<NSkeleton text repeat={3} />
				</div>
			)
	},
})
export default AsyncPlaceholder
export const loading = { loadingComponent: AsyncPlaceholder, errorComponent: AsyncPlaceholder, delay: 0 }
export const CodeBlock = defineAsyncComponent({ ...loading, loader: () => import("./CodeBlock.vue") })
</script>

<style scoped lang="stylus">
.placeholder
	width: 100%
	min-width: 0
	padding: var(--ti-space-4)
	@media (prefers-reduced-motion: no-preference)
		animation: reveal-placeholder var(--ti-motion-duration) 100ms backwards
@keyframes reveal-placeholder
	from
		opacity: 0
</style>
