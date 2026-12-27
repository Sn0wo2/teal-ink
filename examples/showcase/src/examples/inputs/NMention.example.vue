<script lang="tsx">
import { NMention } from "@teal-ink/vue"
import { defineComponent, computed } from "vue"
import { useI18n } from "vue-i18n"

import { useTranslatedRef } from "../../utils/composables"

export default defineComponent(() => {
	const { t } = useI18n()
	const team = computed(() =>
		["linQing", "suWan", "xuRan", "luChuan"].map((person) => {
			const name = t(`examples.NMention.team.${person}`)
			return { label: `${name} · ${t(`examples.NMention.roles.${person}`)}`, value: name }
		}),
	)
	const comment = useTranslatedRef(() =>
		t("examples.NMention.comment", { name: `@${t("examples.NMention.team.luChuan")}` }),
	)
	return () => (
		<NMention
			v-model:value={comment.value}
			options={team.value}
			type="textarea"
			autosize={{ minRows: 3 }}
			placeholder={t("examples.NMention.placeholder")}
			class="example-field"
		/>
	)
})
</script>
