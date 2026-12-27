<script lang="tsx">
import { NCascader } from "@teal-ink/vue"
import { defineComponent, computed, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const value = ref<string | null>("zine-7")
	const options = computed(() => [
		{
			label: t("examples.NCascader.ferry"),
			value: "ferry",
			children: [
				{ label: t("examples.NCascader.partOne"), value: "ferry-1" },
				{ label: t("examples.NCascader.partTwo"), value: "ferry-2" },
			],
		},
		{
			label: t("examples.NCascader.hills"),
			value: "hills",
			children: [
				{ label: t("examples.NCascader.spring"), value: "hills-spring" },
				{ label: t("examples.NCascader.autumn"), value: "hills-autumn" },
			],
		},
		{
			label: t("examples.NCascader.zine"),
			value: "zine",
			children: [
				{ label: t("examples.NCascader.issue", { issue: 6 }), value: "zine-6", disabled: true },
				{ label: t("examples.NCascader.issue", { issue: 7 }), value: "zine-7" },
			],
		},
	])
	return () => (
		<NCascader
			v-model:value={value.value}
			options={options.value}
			placeholder={t("examples.NCascader.placeholder")}
			checkStrategy="child"
			class="example-field"
		/>
	)
})
</script>
