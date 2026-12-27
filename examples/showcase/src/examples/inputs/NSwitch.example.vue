<script lang="tsx">
import { NFlex, NSwitch } from "@teal-ink/vue"
import { defineComponent, reactive } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const settings = reactive({ serif: true, spacious: false, notes: true })
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={20}>
			<NFlex size={[24, 8]}>
				{(Object.keys(settings) as (keyof typeof settings)[]).map((key) => (
					<NFlex key={key} align="center" wrap={false} style="min-height:44px">
						{t(`examples.NSwitch.${key}`)}
						<NSwitch v-model:value={settings[key]} aria-label={t(`examples.NSwitch.${key}`)} />
					</NFlex>
				))}
			</NFlex>
			<div
				style={{
					maxWidth: "36em",
					fontFamily: settings.serif ? "var(--ti-font-serif)" : "var(--ti-font-sans)",
					fontSize: settings.spacious ? "1.25rem" : "1rem",
					lineHeight: settings.spacious ? 2 : 1.65,
				}}
			>
				{t("examples.NSwitch.excerpt")}
				{settings.notes ? (
					<aside style="margin-top:var(--ti-space-3);color:var(--ti-color-accent-text);font-size:.875rem">
						{t("examples.NSwitch.note")}
					</aside>
				) : null}
			</div>
		</NFlex>
	)
})
</script>
