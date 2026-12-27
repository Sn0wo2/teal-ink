<script lang="tsx">
import { NFlex, TiLogo } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<NFlex align="center" size={32}>
			<TiLogo size={56} label={t("examples.TiLogo.label")} class="accent" />
			<TiLogo size={40} />
			<TiLogo size={24} class="sage" />
		</NFlex>
	)
})
</script>

<style scoped lang="stylus">
.accent
	--ti-logo-accent: var(--ti-palette-teal)

.sage
	color: var(--ti-palette-sage)
</style>
