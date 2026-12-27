<script lang="tsx">
import { NButton, NFlex, NPopover, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	return () => (
		<i18n-t
			keypath="examples.NPopover.passage"
			tag="p"
			class="passage"
			v-slots={{
				name: () => (
					<NPopover
						trigger="click"
						placement="bottom"
						style="max-width: 280px"
						v-slots={{
							trigger: () => (
								<NButton text type="primary" class="name">
									{t("examples.NPopover.name")}
								</NButton>
							),
							default: () => (
								<NFlex vertical size={4}>
									<NText strong>{t("examples.NPopover.name")}</NText>
									<NText depth="3">{t("examples.NPopover.role")}</NText>
									<NText>{t("examples.NPopover.note")}</NText>
								</NFlex>
							),
						}}
					/>
				),
			}}
		/>
	)
})
</script>

<style scoped lang="stylus">
.passage
	max-width: 520px
	margin: 0

.name
	text-decoration: underline dotted
	text-underline-offset: 0.25em
</style>
