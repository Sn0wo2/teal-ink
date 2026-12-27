<script lang="tsx">
import { NForm, NFormItem, NSelect } from "@teal-ink/vue"
import { defineComponent, computed, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const status = ref<string | null>("review")
	const reviewers = ref<string[]>(["suWan", "luChuan"])
	const statuses = computed(() =>
		["draft", "review", "scheduled", "published"].map((value) => {
			return { label: t(`examples.NSelect.statuses.${value}`), value, disabled: value === "published" }
		}),
	)
	const team = computed(() =>
		["linQing", "suWan", "xuRan", "luChuan"].map((value) => {
			return { label: t(`examples.NSelect.team.${value}`), value }
		}),
	)
	return () => (
		<NForm labelPlacement="top" class="example-field">
			<NFormItem label={t("examples.NSelect.status")}>
				<NSelect v-model:value={status.value} options={statuses.value} />
			</NFormItem>
			<NFormItem label={t("examples.NSelect.reviewers")}>
				<NSelect
					v-model:value={reviewers.value}
					options={team.value}
					multiple
					filterable
					clearable
					placeholder={t("examples.NSelect.reviewersPlaceholder")}
				/>
			</NFormItem>
		</NForm>
	)
})
</script>
