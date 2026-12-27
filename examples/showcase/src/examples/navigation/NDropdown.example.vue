<script lang="tsx">
import { NButton, NDropdown, NFlex, NIcon, NText } from "@teal-ink/vue"
import { defineComponent, computed, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const last = ref<string>()
	const options = computed(() => [
		{ key: "pin", label: t("examples.NDropdown.actions.pin") },
		{ key: "duplicate", label: t("examples.NDropdown.actions.duplicate") },
		{
			key: "move",
			label: t("examples.NDropdown.actions.move"),
			children: [
				{ key: "partOne", label: t("examples.NDropdown.actions.partOne") },
				{ key: "partTwo", label: t("examples.NDropdown.actions.partTwo"), disabled: true },
			],
		},
		{ key: "divider", type: "divider" },
		{ key: "archive", label: t("examples.NDropdown.actions.archive") },
	])
	return () => (
		<NFlex align="center" size={16}>
			<NDropdown
				options={options.value}
				trigger="click"
				onSelect={(key: string | number) => (last.value = String(key))}
			>
				<NButton
					iconPlacement="right"
					v-slots={{
						icon: () => (
							<NIcon>
								<svg viewBox="0 0 16 16" aria-hidden="true">
									<path
										d="m4 6 4 4 4-4"
										fill="none"
										stroke="currentColor"
										stroke-width="1.5"
										stroke-linecap="round"
									/>
								</svg>
							</NIcon>
						),
						default: () => <> {t("examples.NDropdown.button")}</>,
					}}
				/>
			</NDropdown>
			<NText depth="3" aria-live="polite">
				{last.value ? t(`examples.NDropdown.done.${last.value}`) : ""}
			</NText>
		</NFlex>
	)
})
</script>
