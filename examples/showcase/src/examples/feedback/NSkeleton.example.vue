<script lang="tsx">
import { NAvatar, NButton, NFlex, NSkeleton, NText } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const loading = ref(true)
	const { t } = useI18n()
	return () => (
		<NFlex vertical align="start" size={16} style="max-width: 420px">
			<NFlex size={12} wrap={false} style="width: 100%" aria-busy={loading.value}>
				{loading.value ? (
					<NSkeleton circle width={40} />
				) : (
					<NAvatar round size={40}>
						{t("examples.NSkeleton.initial")}
					</NAvatar>
				)}
				{loading.value ? (
					<NFlex vertical size={10} style="flex: 1">
						<NSkeleton text width="40%" />
						<NSkeleton text repeat={2} />
					</NFlex>
				) : (
					<NFlex vertical size={2} style="flex: 1">
						<NText strong>{t("examples.NSkeleton.name")}</NText>
						<NText>{t("examples.NSkeleton.letter")}</NText>
					</NFlex>
				)}
			</NFlex>
			<NButton
				size="small"
				onClick={() => {
					loading.value = !loading.value
				}}
			>
				{loading.value ? t("examples.NSkeleton.show") : t("examples.NSkeleton.reload")}
			</NButton>
		</NFlex>
	)
})
</script>
