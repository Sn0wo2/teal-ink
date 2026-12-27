<script lang="tsx">
import { NEmpty, NFormItem, NSelect, NTable, type SelectOption, TiButton, TiInput, useTiTheme } from "@teal-ink/vue"
import { watch, defineComponent, computed, onMounted, ref, shallowRef, useTemplateRef } from "vue"
import { useI18n } from "vue-i18n"

import { examples, groups } from "../examples"
import { useCopy } from "../utils/clipboard"
import AsyncPlaceholder, { CodeBlock } from "./AsyncPlaceholder.vue"

export default defineComponent(
	(props: { selected: string | null; onSelect: (name: string) => void }) => {
		const views = ["preview", "code", "api"] as const
		const isolated = new Set(["NGlobalStyle", "NThemeEditor"])

		const { t, locale, tm } = useI18n()
		const copy = useCopy()
		const aliases = computed(() => tm("workshop.aliases") as Record<string, string>)
		const { theme } = useTiTheme()
		const byName = new Map(
			examples.flatMap((example) => [example.name, ...example.members].map((name) => [name, example])),
		)
		const fallback = byName.get("TiButton")
		if (!fallback) throw new Error("The TiButton example is missing")
		const current = computed(() => byName.get(props.selected ?? "") ?? fallback)
		const view = ref<(typeof views)[number]>("preview")
		const query = ref("")
		const resetKey = ref(0)
		const library = shallowRef<typeof import("virtual:component-api").default>()
		const libraryFailed = ref(false)
		const list = useTemplateRef<HTMLElement>("list")
		const grouped = groups.map((group) => ({ group, examples: examples.filter((item) => item.group === group) }))
		watch(
			current,
			() => {
				if (query.value && !match(current.value, query.value.trim().toLowerCase())) query.value = ""
				const item = list.value?.querySelector<HTMLElement>("[aria-current]")
				if (list.value && item && !list.value.contains(document.activeElement))
					list.value.scrollTop = item.offsetTop - list.value.clientHeight / 2
			},
			{ flush: "post" },
		)

		const directory = computed(() => {
			const text = query.value.trim().toLocaleLowerCase()
			return grouped.flatMap(({ group, examples }) => {
				const items = examples.flatMap((example) => match(example, text) ?? [])
				return items.length ? [{ group, items }] : []
			})
		})
		const focusable = computed(() => {
			const visible = directory.value.flatMap(({ items }) => items.map(({ example }) => example))
			return visible.includes(current.value) ? current.value : visible[0]
		})
		const options = computed(() =>
			grouped.map(({ group, examples }) => ({
				type: "group" as const,
				key: group,
				label: t(`workshop.groups.${group}`),
				children: examples.map(({ name }) => ({ label: name, value: name })),
			})),
		)
		const names = computed(() => [current.value.name, ...current.value.members])
		const frameSource = computed(
			() => `?${new URLSearchParams({ preview: current.value.name, theme: theme.value, lang: locale.value })}`,
		)
		const source = ref("")
		const sourceFailed = ref(false)
		const reload = ref(0)
		watch([view, current, reload], ([tab, example], _, onCleanup) => {
			source.value = ""
			sourceFailed.value = false
			if (tab !== "code") return
			let active = true
			onCleanup(() => {
				active = false
			})
			void example.source().then(
				(text) => {
					if (active) source.value = text
				},
				() => {
					if (active) sourceFailed.value = true
				},
			)
		})
		const code = computed(() => [
			{
				key: "import",
				language: "javascript",
				source: `import { ${names.value.join(", ")} } from '@teal-ink/vue'`,
			},
			...(source.value ? [{ key: "source", language: "html", source: source.value }] : []),
		])
		const api = computed(() => names.value.map((name) => ({ name, rows: library.value?.[name] ?? [] })))
		function match(example: (typeof examples)[number], text: string) {
			if (!text) return { example, hits: [] }
			const hits = example.members.filter((member) => member.toLocaleLowerCase().includes(text))
			const label =
				`${example.name} ${t(`workshop.groups.${example.group}`)} ${aliases.value[example.name] ?? ""}`.toLocaleLowerCase()
			return hits.length || label.includes(text) ? { example, hits } : undefined
		}

		function filter(pattern: string, option: SelectOption) {
			const example = byName.get(String(option.value))
			return example !== undefined && match(example, pattern.trim().toLocaleLowerCase()) !== undefined
		}

		function loadLibrary() {
			libraryFailed.value = false
			void import("virtual:component-api").then(
				(module) => {
					library.value = module.default
				},
				() => {
					libraryFailed.value = true
				},
			)
		}

		function show(next: (typeof views)[number]) {
			view.value = next
			if (next === "api" && !library.value) loadLibrary()
		}

		function select(name: string) {
			const example = byName.get(name)
			if (!example) return
			props.onSelect(example.name)
			const url = new URL(location.href)
			url.searchParams.set("component", example.name)
			url.hash = "components"
			if (url.href !== location.href) history.pushState(null, "", url)
		}

		function move(event: KeyboardEvent) {
			const items = [...(list.value?.querySelectorAll("button") ?? [])]
			const index = items.indexOf(event.target as HTMLButtonElement)
			const targets: Record<string, number> = {
				ArrowDown: index + 1,
				ArrowUp: index - 1,
				Home: 0,
				End: items.length - 1,
			}
			const next = items[targets[event.key] ?? -1]
			if (index < 0 || !next) return
			event.preventDefault()
			next.focus()
		}

		onMounted(() => {
			if (!new URLSearchParams(location.search).has("component")) return
			const item = list.value?.querySelector<HTMLElement>("[aria-current]")
			if (list.value && item) list.value.scrollTop = item.offsetTop - list.value.clientHeight / 2
			if (!location.hash) document.getElementById("components")?.scrollIntoView()
		})
		return () => (
			<div class="workshop">
				<div class="workbench">
					<aside class="directory" aria-label={t("workshop.directory")}>
						<TiInput
							v-model={query.value}
							class="directory__search"
							label={t("workshop.search")}
							placeholder={t("workshop.placeholder")}
							hint={t("workshop.count", { examples: examples.length, components: byName.size })}
							clearable
						/>
						<NFormItem class="directory__picker" label={t("workshop.picker")} showFeedback={false}>
							<NSelect
								value={current.value.name}
								options={options.value}
								filter={filter}
								aria-label={t("workshop.picker")}
								filterable
								onUpdate:value={select}
							/>
						</NFormItem>
						{directory.value.length ? (
							<div ref="list" class="directory__list">
								{directory.value.map(({ group, items }) => (
									<div key={group} class="directory__group">
										<h3>{t(`workshop.groups.${group}`)}</h3>
										<ul>
											{items.map(({ example, hits }) => (
												<li key={example.name}>
													<button
														type="button"
														class="directory__item ti-light ti-light-row"
														tabindex={example === focusable.value ? 0 : -1}
														aria-current={example === current.value ? "true" : undefined}
														onClick={() => select(example.name)}
														onKeydown={move}
													>
														{example.name}
														{hits.length ? (
															<span class="directory__hits">{hits.join(", ")}</span>
														) : null}
													</button>
												</li>
											))}
										</ul>
									</div>
								))}
							</div>
						) : (
							<NEmpty
								class="directory__empty"
								description={t("workshop.empty", { query: query.value })}
								v-slots={{
									extra: () => (
										<TiButton
											size="small"
											onClick={() => {
												query.value = ""
											}}
										>
											{t("workshop.clear")}
										</TiButton>
									),
								}}
							/>
						)}
					</aside>
					<section class="stage" aria-labelledby="stage-title">
						<header class="stage__head">
							<div class="stage__meta">
								<p class="stage__group">{t(`workshop.groups.${current.value.group}`)}</p>
								<h3 id="stage-title" class="stage__title">
									{current.value.name}
								</h3>
								{current.value.members.length ? (
									<p class="stage__members">
										{t("workshop.members", { names: current.value.members.join(", ") })}
									</p>
								) : null}
							</div>
							<div class="views" role="group" aria-label={t("workshop.view")}>
								{views.map((name) => (
									<button
										key={name}
										class="ti-light"
										type="button"
										aria-pressed={view.value === name}
										onClick={() => show(name)}
									>
										{t(`workshop.views.${name}`)}
									</button>
								))}
							</div>
						</header>
						<div class="stage__body" v-show={view.value === "preview"}>
							{isolated.has(current.value.name) ? (
								<iframe
									key={resetKey.value}
									class="preview preview--frame"
									src={frameSource.value}
									title={t("workshop.isolated", { name: current.value.name })}
								/>
							) : (
								<div key={`${current.value.name}-${resetKey.value}`} class="preview">
									<div class="preview__content">
										<current.value.component />
									</div>
								</div>
							)}
							<div class="preview__tools">
								<TiButton
									variant="text"
									size="small"
									onClick={() => {
										resetKey.value++
									}}
								>
									{t("workshop.reset")}
								</TiButton>
								<TiButton
									variant="text"
									size="small"
									{...{ tag: "a", href: frameSource.value, target: "_blank", rel: "noopener" }}
								>
									{t("workshop.open")}
								</TiButton>
							</div>
						</div>
						{view.value === "preview" ? null : view.value === "code" ? (
							<div class="stage__body code">
								{code.value.map((block) => (
									<div key={block.key} class="code__block">
										<div class="code__bar ti-light">
											<span>{t(`workshop.code.${block.key}`)}</span>
											<TiButton
												variant="text"
												size="small"
												aria-label={t(`workshop.code.${block.key}Copy`)}
												onClick={() => copy(block.source, t(`workshop.code.${block.key}`))}
											>
												{t("common.copy")}
											</TiButton>
										</div>
										<CodeBlock
											code={block.source}
											language={block.language}
											showLineNumbers={block.key === "source"}
											class="code__content"
										/>
									</div>
								))}
								{sourceFailed.value ? (
									<div role="alert">
										{t("workshop.sourceFailed")}{" "}
										<TiButton
											size="small"
											onClick={() => {
												reload.value++
											}}
										>
											{t("workshop.retry")}
										</TiButton>
									</div>
								) : !source.value ? (
									<AsyncPlaceholder />
								) : null}
							</div>
						) : (
							<div class="stage__body api">
								<p class="api__note">{t("workshop.apiNote")}</p>
								{libraryFailed.value ? (
									<NEmpty
										{...{ role: "alert" }}
										description={t("workshop.apiFailed")}
										v-slots={{
											extra: () => (
												<TiButton size="small" onClick={loadLibrary}>
													{t("workshop.retry")}
												</TiButton>
											),
										}}
									/>
								) : !library.value ? (
									<AsyncPlaceholder />
								) : null}
								{api.value.map((entry) => (
									<section key={entry.name} aria-labelledby={`api-${entry.name}`}>
										<h4 id={`api-${entry.name}`} class="api__name">
											{entry.name}
										</h4>
										{entry.rows.length ? (
											<div class="api__table">
												<NTable size="small">
													<thead>
														<tr>
															{["name", "type", "value"].map((column) => (
																<th key={column}>{t(`workshop.columns.${column}`)}</th>
															))}
														</tr>
													</thead>
													<tbody>
														{entry.rows.map((row) => (
															<tr key={row.name}>
																<td>
																	<code>{row.name}</code>
																</td>
																<td>
																	<code>{row.type}</code>
																</td>
																<td>
																	<code>{row.value}</code>
																</td>
															</tr>
														))}
													</tbody>
												</NTable>
											</div>
										) : (
											<p class="api__note">{t("workshop.noProps")}</p>
										)}
									</section>
								))}
							</div>
						)}
					</section>
				</div>
			</div>
		)
	},
	{ props: ["selected", "onSelect"] },
)
</script>

<style scoped lang="stylus">
.workshop
	min-width: 0
	container-type: inline-size

h3, h4, p
	margin: 0

code
	font-family: var(--ti-font-mono)

.workbench
	display: grid
	grid-template-columns: 232px minmax(0, 1fr)
	gap: var(--ti-space-6)
	align-items: start

.directory
	display: flex
	flex-direction: column
	gap: var(--ti-space-4)
	min-width: 0
	padding: var(--ti-space-4)
	border-radius: var(--ti-radius-surface)
	max-height: calc(100dvh - var(--doc-offset) - 24px)
	position: sticky
	top: var(--doc-offset)
	background: var(--ti-color-surface)

.directory__picker
	display: none

.directory__list
	position: relative
	min-height: 0
	margin-inline: calc(-1 * var(--ti-space-2))
	padding: var(--ti-space-1) var(--ti-space-2)
	overflow-y: auto
	overscroll-behavior: contain

.directory__group
	& + &
		margin-top: var(--ti-space-4)
	h3
		padding: 0 var(--ti-space-3) var(--ti-space-1)
		color: var(--ti-color-text-secondary)
		font-size: var(--ti-font-size-caption)
		font-weight: 500
	ul
		margin: 0
		padding: 0
		list-style: none

.directory__item
	display: flex
	flex-wrap: wrap
	align-content: center
	align-items: baseline
	gap: 0 var(--ti-space-2)
	width: 100%
	min-height: 36px
	padding: var(--ti-space-1) var(--ti-space-3)
	border: 0
	border-radius: var(--ti-radius-control)
	background: none
	color: var(--ti-color-text)
	font: unquote("var(--ti-font-size-label) / 1.6 var(--ti-font-mono)")
	text-align: left
	cursor: pointer
	&:hover
		background-color: var(--ti-well)
	&[aria-current='true']
		background: var(--ti-color-selection)
		color: var(--ti-color-on-selection)
		font-weight: 600

.directory__hits
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-caption)

.stage
	min-width: 0

.stage__head
	display: flex
	flex-wrap: wrap
	align-items: center
	justify-content: space-between
	gap: var(--ti-space-4)

.stage__meta
	min-width: 0

.stage__group, .stage__members
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)

.stage__title
	margin-block: var(--ti-space-1)
	font: unquote("500 1.5rem / 1.3 var(--ti-font-mono)")

.views
	display: inline-flex
	flex: none
	gap: var(--ti-space-1)
	padding: var(--ti-space-1)
	border-radius: var(--ti-radius-pill)
	background: var(--ti-well)
	button
		min-width: 64px
		min-height: var(--ti-control-height)
		padding-inline: var(--ti-space-4)
		border: 0
		border-radius: var(--ti-radius-pill)
		background: none
		color: var(--ti-color-text-secondary)
		font: inherit
		font-size: var(--ti-font-size-label)
		cursor: pointer
		&:hover
			color: var(--ti-color-text)
		&[aria-pressed='true']
			background: var(--ti-color-raised)
			color: var(--ti-color-text)
			font-weight: 600

.stage__body
	min-width: 0
	margin-top: var(--ti-space-5)

.preview
	display: grid
	align-items: center
	width: 100%
	min-height: unquote('clamp(280px, 48vh, 460px)')
	padding: var(--ti-space-8)
	overflow: auto
	border-radius: var(--ti-radius-surface)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-surface)

.preview__content
	min-width: 0

.preview--frame
	border: 0
	display: block
	height: 560px
	padding: 0

.preview__tools
	display: flex
	flex-wrap: wrap
	justify-content: space-between
	gap: var(--ti-space-3)
	margin-top: var(--ti-space-3)

.code
	display: grid
	gap: var(--ti-space-4)

.code__block
	min-width: 0
	overflow: hidden
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-surface)

.code__bar
	display: flex
	align-items: center
	justify-content: space-between
	gap: var(--ti-space-3)
	min-height: 44px
	padding: 0 var(--ti-space-4)
	border-bottom: 1px solid var(--ti-color-border)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)

.code__content
	display: flex
	max-height: 520px
	padding: var(--ti-space-4)
	overflow: auto
	font-size: var(--ti-font-size-label)

.api
	display: grid
	gap: var(--ti-space-8)

.api__note
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)

.api__name
	margin-bottom: var(--ti-space-3)
	font: unquote("500 var(--ti-font-size-body) / 1.5 var(--ti-font-mono)")

.api__table
	max-height: 480px
	overflow: auto
	code
		font-size: var(--ti-font-size-label)

@container (max-width: 799px)
	.workbench
		grid-template-columns: minmax(0, 1fr)
	.directory
		position: static
		padding: 0
		background: none
		max-height: none
	.directory__search, .directory__list, .directory__empty
		display: none
	.directory__picker
		display: grid
	.preview:not(.preview--frame)
		min-height: 320px
		padding: var(--ti-space-4)

@container (max-width: 520px)
	.workbench, .stage__head
		gap: var(--ti-space-3)
	.stage__head
		display: grid
		grid-template-columns: minmax(0, 1fr)
	.stage__title
		font-size: 1.25rem
	.views
		display: grid
		grid-template-columns: repeat(3, minmax(0, 1fr))
		button
			min-height: 44px
			min-width: 0
			padding-inline: var(--ti-space-1)
	.stage__body
		margin-top: var(--ti-space-3)
	.preview:not(.preview--frame)
		min-height: unquote("min(280px, 45svh)")
		padding: var(--ti-space-3)
	.preview__tools
		flex-wrap: wrap
		gap: var(--ti-space-2)
	.code__content, .api__table
		max-height: 60dvh
	.api > section
		min-width: 0
	.api__table :deep(table)
		min-width: 30rem

@media (pointer: coarse)
	.directory__item
		min-height: 44px
</style>
