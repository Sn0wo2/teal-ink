<script lang="tsx">
import { NTable, NTbody, NTd, NTh, NThead, NTr } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const stages = ["copyedit", "cover", "proofs", "delivery"]
	const { t } = useI18n()
	return () => (
		<NTable size="small" style="max-width: 640px">
			<NThead>
				<NTr>
					<NTh>{t("examples.NTable.stage")}</NTh>
					<NTh>{t("examples.NTable.owner")}</NTh>
					<NTh>{t("examples.NTable.due")}</NTh>
				</NTr>
			</NThead>
			<NTbody>
				{stages.map((stage) => (
					<NTr key={stage}>
						<NTd>{t(`examples.NTable.stages.${stage}.name`)}</NTd>
						<NTd>{t(`examples.NTable.stages.${stage}.owner`)}</NTd>
						<NTd>{t(`examples.NTable.stages.${stage}.due`)}</NTd>
					</NTr>
				))}
			</NTbody>
		</NTable>
	)
})
</script>
