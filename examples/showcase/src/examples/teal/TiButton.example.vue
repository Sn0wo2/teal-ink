<script lang="tsx">
import { NSwitch, TiButton } from "@teal-ink/vue"
import { computed, defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

import { useCopy } from "../../utils/clipboard"

export default defineComponent(() => {
	const { t } = useI18n()
	const copy = useCopy()
	const variant = ref<"primary" | "secondary" | "ghost" | "text">("primary")
	const round = ref(false)
	const saved = ref(false)
	const snippet = computed(
		() =>
			`<TiButton variant="${variant.value}"${round.value ? " round" : ""}>${t(saved.value ? "examples.TiButton.undo" : "examples.TiButton.save")}</TiButton>`,
	)
	return () => (
		<div class="button-lab">
			<div class="sample">
				<TiButton variant={variant.value} round={round.value} onClick={() => (saved.value = !saved.value)}>
					{t(saved.value ? "examples.TiButton.undo" : "examples.TiButton.save")}
				</TiButton>
				<span role="status">{t(saved.value ? "examples.TiButton.saved" : "examples.TiButton.reading")}</span>
			</div>
			<div class="options">
				<div role="group" aria-label={t("examples.TiButton.style")}>
					{(["primary", "secondary", "ghost", "text"] as const).map((style) => (
						<button
							type="button"
							class="ti-light"
							key={style}
							aria-pressed={variant.value === style}
							onClick={() => (variant.value = style)}
						>
							{t(`examples.TiButton.${style}`)}
						</button>
					))}
				</div>
				<div>
					<span>{t("examples.TiButton.round")}</span>
					<NSwitch v-model:value={round.value} aria-label={t("examples.TiButton.round")} />
				</div>
				<div class="snippet">
					<code>{snippet.value}</code>
					<TiButton variant="text" onClick={() => copy(snippet.value, "TiButton")}>
						{t("common.copy")}
					</TiButton>
				</div>
			</div>
		</div>
	)
})
</script>

<style scoped lang="stylus">
.button-lab
	display: grid
	grid-template-columns: unquote("repeat(auto-fit,minmax(min(100%, 18rem),1fr))")
	gap: var(--ti-space-6)
	align-items: center

.sample
	display: grid
	place-items: center
	align-content: center
	gap: var(--ti-space-4)
	min-height: 168px
	padding: var(--ti-space-4)
	background: var(--ti-color-raised)
	border-radius: var(--ti-radius-surface)
	span
		color: var(--ti-color-text-secondary)
		font-size: var(--ti-font-size-label)

.options
	display: grid
	gap: var(--ti-space-3)
	min-width: 0
	> div
		display: flex
		align-items: center
		flex-wrap: wrap
		gap: var(--ti-space-2)
		min-height: 44px
	button.ti-light
		min-height: 44px
		padding-inline: var(--ti-space-3)
		border: 0
		border-radius: var(--ti-radius-control)
		font: inherit
		color: inherit
		background: transparent
		cursor: pointer
		&[aria-pressed=true]
			background: var(--ti-color-selection)
			color: var(--ti-color-on-selection)
			font-weight: 600

.snippet
	border-top: 1px solid var(--ti-color-border)
	padding-top: var(--ti-space-3)
	code
		flex: 1 1 12rem
		min-width: 0
		overflow-wrap: anywhere
		font: unquote("var(--ti-font-size-label) / 1.6 var(--ti-font-mono)")
</style>
