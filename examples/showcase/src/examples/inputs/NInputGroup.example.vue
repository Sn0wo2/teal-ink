<script lang="tsx">
import { NButton, NFlex, NInput, NInputGroup, NInputGroupLabel, NInputNumber, useMessage } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const message = useMessage()
	const address = ref("northbank.example/read/ferry-in-fog-12")
	const copies = ref<number | null>(500)

	async function copyLink() {
		try {
			await navigator.clipboard.writeText(`https://${address.value}`)
			message.success(t("examples.NInputGroup.copied"))
		} catch {
			message.error(t("examples.NInputGroup.copyFailed"))
		}
	}
	return () => (
		<NFlex vertical size={12} style="max-width: 480px">
			<NInputGroup>
				<NInputGroupLabel>{"https://"}</NInputGroupLabel>
				<NInput
					v-model:value={address.value}
					inputProps={{ "aria-label": t("examples.NInputGroup.address") }}
				/>
				<NButton onClick={copyLink}>{t("examples.NInputGroup.copy")}</NButton>
			</NInputGroup>
			<NInputGroup>
				<NInputGroupLabel>{t("examples.NInputGroup.printRun")}</NInputGroupLabel>
				<NInputNumber v-model:value={copies.value} min={100} step={100} showButton={false} />
				<NInputGroupLabel>{t("examples.NInputGroup.copies")}</NInputGroupLabel>
			</NInputGroup>
		</NFlex>
	)
})
</script>
