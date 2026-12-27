<script lang="tsx">
import { NFlex, NIcon, NIconWrapper, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={20}>
			<NFlex align="center" size={20}>
				<NIcon size={18} color="var(--ti-color-text-secondary)">
					<span class="public-icon" aria-hidden="true" style="mask-image: url('./icons/sparkle.svg')" />
				</NIcon>
				<NIcon size={24}>
					<span class="public-icon" aria-hidden="true" style="mask-image: url('./icons/sparkle.svg')" />
				</NIcon>
				<NIcon size={32} color="var(--ti-color-accent-text)">
					<span class="public-icon" aria-hidden="true" style="mask-image: url('./icons/cube.svg')" />
				</NIcon>
			</NFlex>
			<NFlex align="center" size={12}>
				<NIconWrapper
					size={40}
					borderRadius={12}
					color="var(--ti-color-selection)"
					iconColor="var(--ti-color-accent-text)"
				>
					<NIcon size={22}>
						<span class="public-icon" aria-hidden="true" style="mask-image: url('./icons/cube.svg')" />
					</NIcon>
				</NIconWrapper>
				<NFlex vertical size={0}>
					<NText>{t("examples.NIcon.title")}</NText>
					<NText depth="3">{t("examples.NIcon.detail")}</NText>
				</NFlex>
			</NFlex>
		</NFlex>
	)
})
</script>
