<script lang="tsx">
import { NDivider, NFlex, NP, NText } from "@teal-ink/vue"
import { defineComponent, Fragment } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const details = ["author", "words", "time"]
	const { t } = useI18n()
	return () => (
		<div style="max-width: 560px">
			<NFlex align="center" size={0}>
				{details.map((detail, index) => (
					<Fragment key={detail}>
						{index ? <NDivider vertical /> : null}
						<NText depth="3">{t(`examples.NDivider.details.${detail}`)}</NText>
					</Fragment>
				))}
			</NFlex>
			<NDivider titlePlacement="left">{t("examples.NDivider.part")}</NDivider>
			<NP>{t("examples.NDivider.opening")}</NP>
			<NDivider dashed />
			<NText depth="3">{t("examples.NDivider.next")}</NText>
		</div>
	)
})
</script>
