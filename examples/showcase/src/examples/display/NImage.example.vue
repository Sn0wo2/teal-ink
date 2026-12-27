<script lang="tsx">
import { NFlex, NImage, NImageGroup, NText } from "@teal-ink/vue"
import { defineComponent } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const sketches = [
		{ key: "river", src: "./images/landscape.svg" },
		{ key: "ferryman", src: "./images/portrait.svg" },
		{ key: "dusk", src: "./images/landscape.svg" },
	]
	const { t } = useI18n()
	return () => (
		<NFlex vertical size={12}>
			<NText depth="3">{t("examples.NImage.caption")}</NText>
			<NImageGroup>
				<NFlex size={12}>
					{sketches.map((sketch) => (
						<NImage
							key={sketch.key}
							src={sketch.src}
							alt={t(`examples.NImage.alt.${sketch.key}`)}
							width="144"
							height="96"
							objectFit="cover"
							class="sketch"
						/>
					))}
				</NFlex>
			</NImageGroup>
		</NFlex>
	)
})
</script>

<style scoped lang="stylus">
.sketch
	overflow: hidden
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-control)
	background: var(--ti-color-surface)
</style>
