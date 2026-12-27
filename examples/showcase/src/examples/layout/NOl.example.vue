<script lang="tsx">
import { NFlex, NLi, NOl, NText, NUl } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const steps = ["draft", "edit", "copyedit", "send"]
	const parcel = ["copy", "bookmark", "postcard"]
	const { t } = useI18n()
	return () => (
		<NFlex size={[48, 16]}>
			<div>
				<NText strong>{t("examples.NOl.stepsTitle")}</NText>
				<NOl>
					{steps.map((step) => (
						<NLi key={step}>{t(`examples.NOl.steps.${step}`)}</NLi>
					))}
				</NOl>
			</div>
			<div>
				<NText strong>{t("examples.NOl.parcelTitle")}</NText>
				<NUl>
					{parcel.map((item) => (
						<NLi key={item}>{t(`examples.NOl.parcel.${item}`)}</NLi>
					))}
				</NUl>
			</div>
		</NFlex>
	)
})
</script>
