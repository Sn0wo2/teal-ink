<script lang="tsx">
import { NAutoComplete } from "@teal-ink/vue"
import { defineComponent, computed, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const value = ref("su.wan")
	const options = computed(() => {
		const name = value.value.split("@")[0]
		return name ? ["northbank.example", "example.com", "example.org"].map((domain) => `${name}@${domain}`) : []
	})
	const { t } = useI18n()
	return () => (
		<NAutoComplete
			v-model:value={value.value}
			options={options.value}
			placeholder={t("examples.NAutoComplete.placeholder")}
			inputProps={{ "aria-label": t("examples.NAutoComplete.label"), autocomplete: "off" }}
			class="example-field"
		/>
	)
})
</script>
