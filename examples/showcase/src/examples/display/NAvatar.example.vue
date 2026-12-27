<script lang="tsx">
import { NAvatar, NAvatarGroup, NFlex, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const reviewers = Array.from({ length: 5 }, () => ({ src: "./images/portrait.svg" }))
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={20}>
			<NFlex align="center" size={16}>
				<NAvatar
					round
					size={56}
					src="./images/portrait.svg"
					imgProps={{ alt: t("examples.NAvatar.portrait") }}
				/>
				<NAvatar round size={48}>
					{t("examples.NAvatar.initial")}
				</NAvatar>
				<NAvatar size={40}>{t("examples.NAvatar.studio")}</NAvatar>
			</NFlex>
			<NFlex align="center" size={12}>
				<NAvatarGroup options={reviewers} max={3} size={32} />
				<NText depth="3">{t("examples.NAvatar.reviewers", { count: reviewers.length })}</NText>
			</NFlex>
		</NFlex>
	)
})
</script>
