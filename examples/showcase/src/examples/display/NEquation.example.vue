<script lang="tsx">
import { NEquation, NFlex, NText } from "@teal-ink/vue"
import katex from "katex"
import { defineComponent } from "vue"

import "katex/dist/katex.min.css"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={12}>
			<NEquation
				value={"t = \\left\\lceil \\frac{w}{250} \\right\\rceil"}
				katex={katex}
				katexOptions={{ displayMode: true }}
			/>
			<NText depth="3">{t("examples.NEquation.legend")}</NText>
			<NText>
				{t("examples.NEquation.example")} <NEquation value={"\\lceil 4820 / 250 \\rceil = 20"} katex={katex} />
			</NText>
		</NFlex>
	)
})
</script>
