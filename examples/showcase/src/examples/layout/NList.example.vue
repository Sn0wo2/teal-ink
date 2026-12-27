<script lang="tsx">
import { NAvatar, NFlex, NList, NListItem, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const letters = ["chenYu", "daiLin", "shenHe"]
	const { t } = useI18n()
	return () => (
		<NList
			bordered
			style="max-width: 560px"
			v-slots={{
				header: () => <NText strong>{t("examples.NList.header", { count: letters.length })}</NText>,
				default: () =>
					letters.map((letter) => (
						<NListItem
							key={letter}
							v-slots={{
								prefix: () => (
									<NAvatar round size={36}>
										{t(`examples.NList.letters.${letter}.initials`)}
									</NAvatar>
								),
								suffix: () => (
									<NText depth="3" style="white-space: nowrap">
										{t(`examples.NList.letters.${letter}.date`)}
									</NText>
								),
								default: () => (
									<NFlex vertical size={2}>
										<NText strong>{t(`examples.NList.letters.${letter}.name`)}</NText>
										<NText depth="3">{t(`examples.NList.letters.${letter}.excerpt`)}</NText>
									</NFlex>
								),
							}}
						/>
					)),
			}}
		/>
	)
})
</script>
