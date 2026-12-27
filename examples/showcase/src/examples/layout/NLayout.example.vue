<script lang="tsx">
import { NFlex, NLayout, NLayoutContent, NLayoutFooter, NLayoutHeader, NLayoutSider, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const folders = [
		{ key: "drafts", count: 3 },
		{ key: "scheduled", count: 1 },
		{ key: "published", count: 14 },
	]
	const padding = "padding: var(--ti-space-3)"
	const { t } = useI18n()
	return () => (
		<NLayout class="shell" contentStyle="display: flex; flex-direction: column">
			<NLayoutHeader bordered style={padding}>
				<NText strong>{t("examples.NLayout.studio")}</NText>
			</NLayoutHeader>
			<NLayout hasSider>
				<NLayoutSider bordered width={132} contentStyle={padding}>
					<NFlex vertical size={8}>
						{folders.map((folder) => (
							<NFlex key={folder.key} justify="space-between" wrap={false}>
								<NText>{t(`examples.NLayout.folders.${folder.key}`)}</NText>
								<NText depth="3">{folder.count}</NText>
							</NFlex>
						))}
					</NFlex>
				</NLayoutSider>
				<NLayoutContent contentStyle={padding}>
					<NFlex vertical size={4}>
						<NText strong>{t("examples.NLayout.chapter")}</NText>
						<NText>{t("examples.NLayout.excerpt")}</NText>
					</NFlex>
				</NLayoutContent>
			</NLayout>
			<NLayoutFooter bordered style={padding}>
				<NText depth="3">{t("examples.NLayout.status")}</NText>
			</NLayoutFooter>
		</NLayout>
	)
})
</script>

<style scoped lang="stylus">
.shell
	max-width: 640px
	height: 260px
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-surface)
</style>
