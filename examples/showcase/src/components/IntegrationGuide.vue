<script lang="tsx">
import { defineTealInkElements } from "@teal-ink/elements"
import { TiButton, useTiTheme } from "@teal-ink/vue"
import { defineAsyncComponent, defineComponent, computed, ref } from "vue"
import { useI18n } from "vue-i18n"

import { useCopy } from "../utils/clipboard"

import tokenCss from "@teal-ink/vue/tokens.css?raw"

const CodeBlock = defineAsyncComponent(() => import("./CodeBlock.vue"))
export default defineComponent(() => {
	const codeVisible = ref(false)
	const cssExample = `@import '@teal-ink/vue/tokens.css';

.note {
  background: var(--ti-color-surface);
  color: var(--ti-color-text);
  font-family: var(--ti-font-sans);
  line-height: var(--ti-line-height-body);
  padding: var(--ti-space-6);
  border-radius: var(--ti-radius-surface);
}

.note :focus-visible {
  outline: 2px solid var(--ti-color-focus);
  outline-offset: var(--ti-space-1);
}`
	defineTealInkElements()
	const archived = ref([false, false])
	const { t, locale } = useI18n()
	const copy = useCopy()
	const { theme } = useTiTheme()
	const routes = computed(() => {
		const [naive, date] = locale.value === "en" ? ["enUS", "dateEnUS"] : ["zhCN", "dateZhCN"]
		const archive = t("showcase.start.archive")
		const undo = t("showcase.start.undo")
		const saved = t("showcase.start.archived")
		const active = t("showcase.start.active")
		return [
			{
				title: "Vue 3",
				text: t("showcase.start.vue"),
				install: "npm install @teal-ink/vue",
				code: `<script lang="tsx">
import { ${[date, naive, "TiButton", "TiProvider"].sort((a, b) => a.localeCompare(b)).join(", ")} } from '@teal-ink/vue'
import '@teal-ink/vue/style.css'
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const archived = ref(false)
    return () => (
      <TiProvider mode="system" locale={${naive}} dateLocale={${date}}>
        <p role="status">{archived.value ? '${saved}' : '${active}'}</p>
        <TiButton
          variant={archived.value ? 'secondary' : 'primary'}
          onClick={() => { archived.value = !archived.value }}
        >
          {archived.value ? '${undo}' : '${archive}'}
        </TiButton>
      </TiProvider>
    )
  },
})
\x3c/script>`,
			},
			{
				title: "Web Components",
				text: t("showcase.start.elements"),
				install: "npm install @teal-ink/elements",
				code: `<script type="module">
  import '@teal-ink/elements/register'
  const action = document.querySelector('#action')
  let archived = false
  action.addEventListener('click', () => {
    archived = !archived
    document.querySelector('#note').textContent = archived ? '${saved}' : '${active}'
    action.setAttribute('variant', archived ? 'secondary' : 'primary')
    action.textContent = archived ? '${undo}' : '${archive}'
  })
\x3c/script>

<ti-provider mode="system" locale="${locale.value === "en" ? "en-US" : "zh-CN"}">
  <p role="status" id="note">${active}</p>
  <ti-button id="action" variant="primary">${archive}</ti-button>
</ti-provider>`,
			},
		]
	})
	return () => (
		<section id="start" class="section" aria-labelledby="start-title">
			<header class="section__head">
				<h2 id="start-title">{t("showcase.nav.start")}</h2>
				<p>{t("showcase.start.lede")}</p>
			</header>
			<div class="routes">
				{routes.value.map((route, index) => (
					<article key={route.title} class="route">
						<h3>{route.title}</h3>
						<p>{route.text}</p>
						<div class="pattern">
							<p role="status">
								{t(archived.value[index] ? "showcase.start.archived" : "showcase.start.active")}
							</p>
							{index === 0 ? (
								<TiButton
									variant={archived.value[index] ? "secondary" : "primary"}
									onClick={() => {
										archived.value[index] = !archived.value[index]
									}}
								>
									{t(archived.value[index] ? "showcase.start.undo" : "showcase.start.archive")}
								</TiButton>
							) : (
								<ti-provider mode={theme.value} locale={locale.value === "en" ? "en-US" : "zh-CN"}>
									<ti-button
										variant={archived.value[index] ? "secondary" : "primary"}
										onClick={() => {
											archived.value[index] = !archived.value[index]
										}}
									>
										{t(archived.value[index] ? "showcase.start.undo" : "showcase.start.archive")}
									</ti-button>
								</ti-provider>
							)}
						</div>
						<div class="command">
							<code>{route.install}</code>
							<TiButton
								variant="text"
								size="small"
								aria-label={t("common.copyValue", { value: route.install })}
								onClick={() => copy(route.install)}
							>
								{t("common.copy")}
							</TiButton>
						</div>
						<details
							onToggle={(event) => {
								if ((event.currentTarget as HTMLDetailsElement).open) codeVisible.value = true
							}}
						>
							<summary>{t("showcase.start.code")}</summary>
							{index === 0 ? (
								<p>
									{t("showcase.start.jsx", {
										install: "npm install -D @vitejs/plugin-vue-jsx",
										plugins: "[vue(), vueJsx()]",
									})}{" "}
									<a href="https://github.com/Sn0wo2/teal-ink#vue">{t("showcase.start.config")}</a>
								</p>
							) : null}
							{codeVisible.value ? (
								<CodeBlock code={route.code} language="html" class="route__code" />
							) : null}
							<TiButton variant="text" onClick={() => copy(route.code, route.title)}>
								{t("common.copy")}
							</TiButton>
						</details>
					</article>
				))}
			</div>
			<details
				onToggle={(event) => {
					if ((event.currentTarget as HTMLDetailsElement).open) codeVisible.value = true
				}}
				id="css"
				class="css-example"
			>
				<summary>{t("showcase.guide.css")}</summary>
				<p>{t("showcase.guide.lede")}</p>
				<div class="command ti-light">
					<code>{"teal-ink.css"}</code>
					<TiButton variant="text" onClick={() => copy(tokenCss, "teal-ink.css")}>
						{t("showcase.guide.copy")}
					</TiButton>
				</div>
				<p>{t("showcase.guide.cssHint")}</p>
				{codeVisible.value ? <CodeBlock code={cssExample} language="css" class="route__code" /> : null}
			</details>
		</section>
	)
})
</script>

<style scoped lang="stylus">
.css-example
	margin-top: var(--ti-space-5)
	p
		max-width: 42rem
		margin-block: var(--ti-space-3)
	.command
		margin-block: var(--ti-space-4)
	.route__code
		background: var(--ti-color-surface)

details
	min-width: 0

.routes
	display: grid
	grid-template-columns: repeat(2, minmax(0, 1fr))
	gap: var(--ti-space-6)

.pattern
	display: flex
	flex-wrap: wrap
	align-items: center
	justify-content: space-between
	gap: var(--ti-space-4)
	padding-block: var(--ti-space-4)
	border-top: 1px solid var(--ti-color-border)

.route
	display: grid
	grid-template-rows: auto auto auto auto 1fr
	gap: var(--ti-space-4)
	min-width: 0
	padding: var(--panel-inset)
	border-radius: var(--ti-radius-surface)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-surface)
	h3
		font: unquote("400 1.25rem / 1.3 var(--ti-font-serif)")
	p
		color: var(--ti-color-text-secondary)
		line-height: var(--ti-line-height-body)

.route__code
	display: block
	min-width: 0
	overflow: auto
	padding: var(--ti-space-4)
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-raised)
	font-size: var(--ti-font-size-label)

@media (max-width: 860px)
	.routes
		grid-template-columns: minmax(0, 1fr)

@media (max-width: 720px)
	.route
		padding: var(--ti-space-4)
</style>
