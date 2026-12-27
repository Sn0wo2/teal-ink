<script lang="tsx">
import { NColorPicker, NFlex, NText, palette } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const value = ref<string>(palette.sage)
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={8} class="example-field">
			<NText depth="3">{t("examples.NColorPicker.label")}</NText>
			<NColorPicker
				v-model:value={value.value}
				swatches={Object.values(palette)}
				modes={["hex"]}
				showAlpha={false}
			/>
		</NFlex>
	)
})
</script>
