<script lang="tsx">
import { NButton, NButtonGroup, NFlex, NxButton } from "@teal-ink/vue"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

export default defineComponent(() => {
	const { t } = useI18n()
	const page = ref(0)
	const bookmark = ref<number | null>(null)
	const pages = ["pier", "fog", "crossing"]
	return () => (
		<NFlex vertical size={16}>
			<div aria-live="polite">
				<h3>{t("examples.NButton.chapter", { n: page.value + 1 })}</h3>
				<p>{t(`examples.NButton.${pages[page.value]}`)}</p>
			</div>
			<NFlex align="center">
				<NButtonGroup>
					<NButton disabled={page.value === 0} onClick={() => page.value--}>
						{t("examples.NButton.previous")}
					</NButton>
					<NButton disabled={page.value === pages.length - 1} onClick={() => page.value++}>
						{t("examples.NButton.next")}
					</NButton>
				</NButtonGroup>
				<NButton
					type="primary"
					ghost={bookmark.value === page.value}
					onClick={() => (bookmark.value = bookmark.value === page.value ? null : page.value)}
				>
					{t(bookmark.value === page.value ? "examples.NButton.remove" : "examples.NButton.mark")}
				</NButton>
				{bookmark.value !== null && bookmark.value !== page.value ? (
					<NxButton text type="primary" onClick={() => (page.value = bookmark.value ?? page.value)}>
						{t("examples.NButton.resume", { n: bookmark.value + 1 })}
					</NxButton>
				) : null}
			</NFlex>
		</NFlex>
	)
})
</script>
