<script lang="tsx">
import { NButton, NDrawer, NDrawerContent, NFlex, NText } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const show = ref(false)
	const notes = ["opening", "dates", "bell"]
	const { t } = useI18n()
	return () => (
		<>
			<NButton
				onClick={() => {
					show.value = true
				}}
			>
				{t("examples.NDrawer.open", { count: notes.length })}
			</NButton>
			<NDrawer v-model:show={show.value} placement="right" width="min(400px, 100vw)">
				<NDrawerContent
					title={t("examples.NDrawer.title")}
					closable
					v-slots={{
						footer: () => (
							<NFlex justify="end">
								<NButton
									onClick={() => {
										show.value = false
									}}
								>
									{t("examples.NDrawer.later")}
								</NButton>
								<NButton
									type="primary"
									onClick={() => {
										show.value = false
									}}
								>
									{t("examples.NDrawer.resolve")}
								</NButton>
							</NFlex>
						),
						default: () => (
							<NFlex vertical size={16}>
								{notes.map((note) => (
									<NFlex key={note} vertical size={2}>
										<NText depth="3">{t(`examples.NDrawer.notes.${note}.author`)}</NText>
										<NText>{t(`examples.NDrawer.notes.${note}.text`)}</NText>
									</NFlex>
								))}
							</NFlex>
						),
					}}
				/>
			</NDrawer>
		</>
	)
})
</script>
