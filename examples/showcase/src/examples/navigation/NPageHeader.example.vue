<script lang="tsx">
import { NBreadcrumb, NBreadcrumbItem, NButton, NFlex, NPageHeader, NStatistic } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t, n } = useI18n()
	return () => (
		<NPageHeader
			subtitle={t("examples.NPageHeader.subtitle")}
			style="max-width: 720px"
			v-slots={{
				header: () => (
					<NBreadcrumb>
						<NBreadcrumbItem href="#studio">{t("examples.NPageHeader.studio")}</NBreadcrumbItem>
						<NBreadcrumbItem href="#works">{t("examples.NPageHeader.works")}</NBreadcrumbItem>
					</NBreadcrumb>
				),
				title: () => <span class="title">{t("examples.NPageHeader.title")}</span>,
				extra: () => (
					<NFlex size={8}>
						<NButton>{t("examples.NPageHeader.share")}</NButton>
						<NButton type="primary">{t("examples.NPageHeader.newChapter")}</NButton>
					</NFlex>
				),
				footer: () => t("examples.NPageHeader.next"),
				default: () => (
					<NFlex size={[40, 16]}>
						<NStatistic label={t("examples.NPageHeader.chapters")} value={12} tabularNums />
						<NStatistic label={t("examples.NPageHeader.words")} value={n(58_300)} tabularNums />
						<NStatistic label={t("examples.NPageHeader.subscribers")} value={n(1286)} tabularNums />
					</NFlex>
				),
			}}
		/>
	)
})
</script>

<style scoped lang="stylus">
.title
	font-family: var(--ti-font-serif)
</style>
