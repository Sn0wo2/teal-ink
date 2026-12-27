<script lang="tsx">
import { NBreadcrumb, NBreadcrumbItem } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const trail = ["studio", "ferry", "partTwo"]
	const { t } = useI18n()
	return () => (
		<NBreadcrumb class="trail">
			{trail.map((crumb) => (
				<NBreadcrumbItem key={crumb} href={`#${crumb}`}>
					{t(`examples.NBreadcrumb.${crumb}`)}
				</NBreadcrumbItem>
			))}
			<NBreadcrumbItem clickable={false}>{t("examples.NBreadcrumb.chapter")}</NBreadcrumbItem>
		</NBreadcrumb>
	)
})
</script>

<style scoped lang="stylus">
.trail
	white-space: normal
</style>
