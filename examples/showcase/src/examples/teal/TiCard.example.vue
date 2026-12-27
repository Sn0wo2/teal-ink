<script lang="tsx">
import { NFlex, TiButton, TiCard, TiTag, TiInput } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const edit = ref(false)
	const outline = ref(false)
	const draft = ref("")
	return () => (
		<NFlex size={16} style="max-width: 720px">
			<TiCard
				title={t("examples.TiCard.title")}
				style="flex: 1 1 260px"
				v-slots={{
					"header-extra": () => (
						<TiTag tone="accent" size="small">
							{t("examples.TiCard.status")}
						</TiTag>
					),
					footer: () => (
						<NFlex>
							<TiButton variant="primary" size="small">
								{t("examples.TiCard.continue")}
							</TiButton>
							<TiButton
								size="small"
								aria-expanded={outline.value}
								onClick={() => (outline.value = !outline.value)}
							>
								{t("examples.TiCard.outline")}
							</TiButton>
						</NFlex>
					),
					default: () => (
						<NFlex vertical>
							{t("examples.TiCard.summary")}
							{outline.value ? (
								<ol>
									{["rain", "fog", "departure"].map((k) => (
										<li key={k}>{t("examples.TiCard." + k)}</li>
									))}
								</ol>
							) : null}
							{edit.value ? (
								<TiInput type="textarea" v-model={draft.value} label={t("examples.TiCard.draft")} />
							) : draft.value ? (
								<p>{draft.value}</p>
							) : null}
						</NFlex>
					),
				}}
			/>
			<TiCard title={t("examples.TiCard.letter")} raised style="flex: 1 1 260px">
				{t("examples.TiCard.letterBody")}
			</TiCard>
		</NFlex>
	)
})
</script>
