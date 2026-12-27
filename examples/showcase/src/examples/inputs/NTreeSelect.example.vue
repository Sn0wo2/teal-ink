<script lang="tsx">
import { NTreeSelect } from "@teal-ink/vue"
import { defineComponent, computed, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const value = ref<string | null>("ferry-12")
	const options = computed(() => [
		{
			label: t("examples.NTreeSelect.ferry"),
			key: "ferry",
			children: [
				{ label: t("examples.NTreeSelect.chapter", { chapter: 11 }), key: "ferry-11" },
				{ label: t("examples.NTreeSelect.chapter", { chapter: 12 }), key: "ferry-12" },
				{ label: t("examples.NTreeSelect.chapter", { chapter: 13 }), key: "ferry-13", disabled: true },
			],
		},
		{
			label: t("examples.NTreeSelect.hills"),
			key: "hills",
			children: [
				{ label: t("examples.NTreeSelect.well"), key: "hills-well" },
				{ label: t("examples.NTreeSelect.pines"), key: "hills-pines" },
			],
		},
		{ label: t("examples.NTreeSelect.inbox"), key: "inbox" },
	])
	return () => (
		<NTreeSelect
			v-model:value={value.value}
			options={options.value}
			defaultExpandedKeys={["ferry"]}
			placeholder={t("examples.NTreeSelect.placeholder")}
			filterable
			class="example-field"
		/>
	)
})
</script>
