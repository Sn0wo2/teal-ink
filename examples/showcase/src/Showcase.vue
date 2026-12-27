<script lang="tsx">
import { TiLogo, TiThemeSwitch, useTiTheme } from "@teal-ink/vue"
import { themes } from "@teal-ink/vue/tokens"
import {
	nextTick,
	computed,
	shallowRef,
	useTemplateRef,
	defineComponent,
	defineAsyncComponent,
	onBeforeUnmount,
	onMounted,
	ref,
	watch,
	watchEffect,
} from "vue"
import { useI18n } from "vue-i18n"

import AccessibilityGuide from "./components/AccessibilityGuide.vue"
import IntegrationGuide from "./components/IntegrationGuide.vue"
import InteractionGuide from "./components/InteractionGuide.vue"
import LayoutGuide from "./components/LayoutGuide.vue"
import VisualFoundations from "./components/VisualFoundations.vue"
import { examples } from "./examples"

export default defineComponent(() => {
	const ComponentWorkshop = defineAsyncComponent(() => import("./components/ComponentWorkshop.vue"))
	const choices = {
		navigation: ["NMenu", "NTabs"],
		search: ["NInput", "NSelect"],
		selection: ["NCheckbox", "NRadio"],
		feedback: ["NMessageProvider", "NDialog"],
		sync: ["NAlert", "NProgress"],
	}
	const chapters = {
		foundations: ["language", "colors", "type", "imagery", "layout"],
		patterns: ["interaction", "content", "accessibility"],
		tasks: Object.keys(choices),
		development: ["start", "components"],
	}
	const sectionsByGroup = Object.entries(chapters)
	const samples = ["zh-CN", "en-US", "de-DE", "ar-EG"].map((lang) => ({
		lang,
		date: new Intl.DateTimeFormat(lang, { dateStyle: "long", timeZone: "UTC" }).format(Date.UTC(2026, 8, 18)),
		size: new Intl.NumberFormat(lang, { style: "unit", unit: "megabyte" }).format(1820.5),
	}))
	const symbols: Record<string, string> = {
		language: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
		colors: "M12 3a9 9 0 1 0 0 18q3 0 2-3t3-3q4 0 4-4c0-4-4-8-9-8ZM7 11h1m2-4h1m4 1h1",
		type: "M3 5h12M9 5v14m-3 0h6m1-8h8m-4 0v8m-2 0h4",
		imagery: "M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2Zm-2 12 5-5 5 5 3-3 5 5M15 8h1",
		layout: "M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2Zm4 0v16m0-10h12",
		interaction: "M3 19C11 19 8 5 21 5m-5-3 5 3-3 5M3 14h2m-2-5h4",
		content: "M4 6h16M4 12h16M4 18h10",
		accessibility: "M10 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0M3 8q9 3 18 0m-9 2v4l-4 7m4-7 4 7",
		navigation: "M21 3 3 11l8 2 2 8 8-18Z",
		search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
		selection: "M20 11v7q0 2-2 2H6q-2 0-2-2V6q0-2 2-2h8m-6 7 4 4 9-10",
		feedback: "M6 4h12q3 0 3 3v8q0 3-3 3h-8l-5 3v-3q-2 0-2-3V7q0-3 3-3Zm3 7 2 2 4-4",
		sync: "M4 10a8 8 0 0 1 15-2m1-5v6h-6m6 5a8 8 0 0 1-15 2m-1 5v-6h6",
		start: "m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18",
		components: "M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z",
	}
	const narrow = matchMedia("(max-width: 1100px)")
	const compact = ref(narrow.matches)
	const reduced = matchMedia("(prefers-reduced-motion: reduce)")
	const opening = ref(!reduced.matches)
	const hidden = ref(document.hidden)
	watchEffect((cleanup) => {
		if (!opening.value) return
		const events = new AbortController()
		const options = { signal: events.signal, passive: true, capture: true }
		const dismiss = () => {
			opening.value = false
		}
		const visibility = () => {
			hidden.value = document.hidden
		}
		visibility()
		document.addEventListener("visibilitychange", visibility, options)
		reduced.addEventListener("change", dismiss, options)
		for (const event of ["keydown", "pointerdown", "wheel", "touchstart"])
			window.addEventListener(event, dismiss, options)
		cleanup(() => events.abort())
	})
	const sheet = useTemplateRef<HTMLDialogElement>("sheet")
	const indexedHeadings: HTMLElement[] = []
	const finder = useTemplateRef<HTMLDialogElement>("finder")
	const query = ref("")
	const index = shallowRef<{ title: string; group: string; href: string; keywords: string }[]>([])
	const results = computed(() => {
		const text = query.value.trim().toLowerCase()
		if (!text) return index.value
		const matches = index.value.filter((item) => item.keywords.includes(text))
		return matches.sort((a, b) => Number(b.title.toLowerCase() === text) - Number(a.title.toLowerCase() === text))
	})
	function openSearch(event?: MouseEvent) {
		const dialog = finder.value
		sheet.value?.close()
		if (!dialog || dialog.open || document.querySelector("dialog[open]")) return
		if (event?.currentTarget instanceof HTMLElement) event.currentTarget.focus({ preventScroll: true })
		query.value = ""
		const entries = sectionsByGroup.flatMap(([group, links]) =>
			links.map((id) => {
				const title = t(`showcase.nav.${id}`)
				return { title, group: t(`showcase.nav.${group}`), href: `#${id}`, keywords: title.toLowerCase() }
			}),
		)
		for (const heading of indexedHeadings) {
			const section = heading.closest("main > section")
			if (!section) continue
			const title = heading.matches(".light-stage")
				? t("showcase.layout.surfaces.material")
				: heading.matches(".timing")
					? t("showcase.interaction.motion.curveTitle")
					: heading.textContent.trim()
			entries.push({
				title,
				group: t(`showcase.nav.${section.id}`),
				href: `#${heading.id}`,
				keywords: (
					title +
					(heading.matches(".light-stage")
						? " glass blur scattering refraction diffusion 毛玻璃 光感 散射 折射 散光"
						: "")
				).toLowerCase(),
			})
		}
		entries.push({
			title: t("showcase.guide.css"),
			group: t("showcase.nav.start"),
			href: "#css",
			keywords: t("showcase.guide.css").toLowerCase() + " css tokens",
		})
		const aliases = tm("workshop.aliases") as Record<string, string>
		for (const example of examples) {
			const group = t(`workshop.groups.${example.group}`)
			for (const title of [example.name, ...example.members]) {
				const url = new URL(location.href)
				url.searchParams.set("component", title)
				url.hash = "components"
				entries.push({
					title,
					group,
					href: url.search + url.hash,
					keywords: `${title} ${group} ${aliases[title] ?? ""}`.toLowerCase(),
				})
			}
		}
		index.value = entries
		dialog.showModal()
		const list = dialog.querySelector("nav")
		if (list) list.scrollTop = 0
		dialog.querySelector("input")?.focus()
	}
	function shortcut(event: KeyboardEvent) {
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k" && !event.isComposing) {
			event.preventDefault()
			openSearch()
		}
	}
	function follow(event: MouseEvent) {
		if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
		const url = new URL((event.currentTarget as HTMLAnchorElement).href)
		const target = document.getElementById(url.hash.slice(1))
		if (!target) return
		event.preventDefault()
		finder.value?.close()
		sheet.value?.close()
		if (url.href !== location.href) history.pushState(null, "", url)
		if (url.hash === "#components") {
			workshopVisible.value = true
			selected.value = url.searchParams.get("component")
		}
		if (target instanceof HTMLDetailsElement) {
			target.open = true
			target.querySelector("summary")?.focus({ preventScroll: true })
		} else {
			target.tabIndex = -1
			target.focus({ preventScroll: true })
		}
		target.scrollIntoView()
	}
	const selected = ref(new URLSearchParams(location.search).get("component"))
	const restore = () => {
		selected.value = new URLSearchParams(location.search).get("component")
		const target = document.getElementById(location.hash.slice(1))
		if (target instanceof HTMLDetailsElement) target.open = true
		return target
	}
	const current = ref("language")
	watch(
		[current, compact],
		() => {
			const link = document.querySelector<HTMLElement>(".contents [aria-current]")
			if (link?.offsetParent) {
				const nav = link.closest("nav")
				if (!nav) return
				const item = link.getBoundingClientRect(),
					box = nav.getBoundingClientRect()
				if (item.top < box.top) nav.scrollTop += item.top - box.top
				if (item.bottom > box.bottom) nav.scrollTop += item.bottom - box.bottom
			}
		},
		{ flush: "post" },
	)
	const workshopVisible = ref(
		new URLSearchParams(location.search).has("component") || location.hash === "#components",
	)
	onMounted(() => {
		const adapt = () => {
			sheet.value?.close()
			compact.value = narrow.matches
		}
		narrow.addEventListener("change", adapt)
		window.addEventListener("keydown", shortcut)
		window.addEventListener("popstate", restore)
		for (const section of document.querySelectorAll("main > section:not(#components)")) {
			section
				.querySelectorAll<HTMLElement>(".rule > h3, .demo__title, .light-stage, .timing")
				.forEach((heading, i) => {
					if (!heading.id) heading.id = section.id + "-" + (i + 1)
					indexedHeadings.push(heading)
				})
		}
		const target = restore()
		if (target && !window.scrollY) target.scrollIntoView()
		const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"))
		const visible = new Set<Element>()
		const contents = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) visible.add(entry.target)
					else visible.delete(entry.target)
				}
				current.value = sections.find((section) => visible.has(section))?.id ?? current.value
			},
			{ rootMargin: `-${parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 4}px 0px 0px` },
		)
		for (const section of sections) contents.observe(section)
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					workshopVisible.value = true
					observer.disconnect()
				}
			},
			{ rootMargin: "800px" },
		)
		const workshop = document.getElementById("components")
		if (workshop && !workshopVisible.value) observer.observe(workshop)
		onBeforeUnmount(() => {
			narrow.removeEventListener("change", adapt)
			window.removeEventListener("keydown", shortcut)
			window.removeEventListener("popstate", restore)
			contents.disconnect()
			observer.disconnect()
		})
	})
	const { t, locale, tm } = useI18n()
	const { theme, mode } = useTiTheme()
	watchEffect(() =>
		document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themes[theme.value].canvas),
	)
	return () => {
		const tools = (
			<div class="site-tools">
				<button
					class="locale ti-light"
					type="button"
					{...{ lang: locale.value === "en" ? "zh-CN" : "en" }}
					onClick={async () => {
						const section = sheet.value?.open
							? document.getElementById(current.value)
							: (document
									.elementFromPoint(window.innerWidth * 0.6, 120)
									?.closest(".demo, .rule, main > section") ?? document.getElementById(current.value))
						const top = section?.getBoundingClientRect().top
						locale.value = locale.value === "en" ? "zh-CN" : "en"
						await nextTick()
						if (section && top !== undefined) window.scrollBy(0, section.getBoundingClientRect().top - top)
					}}
				>
					{t("showcase.language")}
				</button>
				<TiThemeSwitch />
			</div>
		)
		const contents = (
			<nav class={["contents", { "ti-glass": !compact.value }]} aria-label={t("showcase.nav.label")}>
				{sectionsByGroup.map(([group, links]) => (
					<div key={group}>
						<p>{t(`showcase.nav.${group}`)}</p>
						{links.map((link) => (
							<a
								key={link}
								class="ti-light ti-light-row"
								href={`#${link}`}
								aria-current={current.value === link ? "location" : undefined}
								onClick={follow}
							>
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<path d={symbols[link]} />
								</svg>
								{t(`showcase.nav.${link}`)}
							</a>
						))}
					</div>
				))}
			</nav>
		)
		return (
			<div id="top" class="showcase">
				{opening.value && !hidden.value && (
					<div
						class="opening"
						aria-hidden="true"
						onAnimationend={(event) => {
							if (event.target === event.currentTarget) opening.value = false
						}}
					>
						<TiLogo size={68} />
						<span>{t("showcase.brand")}</span>
					</div>
				)}
				<a href="#main" class="skip-link">
					{t("showcase.skip")}
				</a>
				<dialog
					ref="finder"
					class="finder ti-glass"
					onClose={() => {
						index.value = []
					}}
					aria-label={t("showcase.find")}
					onClick={(event) => {
						if (event.target === finder.value) finder.value?.close()
					}}
					onKeydown={(event) => {
						if (event.isComposing) return
						if (event.key === "Escape") {
							event.preventDefault()
							finder.value?.close()
							return
						}
						const links = Array.from(finder.value?.querySelectorAll("a") ?? [])
						const i = links.indexOf(event.target as HTMLAnchorElement)
						if (event.key === "ArrowDown" || event.key === "ArrowUp") {
							event.preventDefault()
							const next = i + (event.key === "ArrowDown" ? 1 : -1)
							if (next < 0) finder.value?.querySelector("input")?.focus()
							else links[next]?.focus()
						} else if (event.key === "Enter" && i < 0 && event.target instanceof HTMLInputElement) {
							event.preventDefault()
							links[0]?.click()
						}
					}}
				>
					<div>
						<div class="finder__bar">
							<input
								type="text"
								inputmode="search"
								v-model={query.value}
								aria-label={t("showcase.find")}
								placeholder={t("showcase.find")}
								onInput={() => {
									const list = finder.value?.querySelector("nav")
									if (list) list.scrollTop = 0
								}}
							/>
							<button class="close ti-light" type="button" onClick={() => finder.value?.close()}>
								{t("showcase.close")}
							</button>
						</div>
						<nav aria-label={t("showcase.find")}>
							{results.value.map((item) => (
								<a class="ti-light ti-light-row" key={item.href} href={item.href} onClick={follow}>
									{item.title}
									<small>{item.group}</small>
								</a>
							))}
							{!results.value.length ? (
								<p role="status">{t("workshop.empty", { query: query.value })}</p>
							) : null}
						</nav>
					</div>
				</dialog>
				<header class="wrap site-header ti-glass">
					<a
						href="#top"
						class="brand"
						aria-label={t("showcase.home")}
						onClick={(event) => {
							if (
								!event.ctrlKey &&
								!event.metaKey &&
								!event.shiftKey &&
								!event.altKey &&
								!reduced.matches
							)
								opening.value = true
						}}
					>
						<TiLogo size={30} />
						<span class="brand__name">{t("showcase.brand")}</span>
					</a>
					{compact.value ? (
						<button
							class="chapter-picker ti-light"
							type="button"
							aria-haspopup="dialog"
							aria-label={`${t("showcase.nav.contents")} · ${t("showcase.nav." + current.value)}`}
							onClick={(event) => {
								;(event.currentTarget as HTMLButtonElement).focus({ preventScroll: true })
								sheet.value?.showModal()
								sheet.value?.querySelector<HTMLElement>("[aria-current]")?.focus()
							}}
						>
							<span>{t("showcase.nav." + current.value)}</span>
						</button>
					) : null}
					<button
						class="find ti-light"
						type="button"
						onClick={openSearch}
						aria-keyshortcuts="Control+k Meta+k"
						aria-haspopup="dialog"
						aria-label={t("showcase.find")}
					>
						<svg viewBox="0 0 24 24" aria-hidden="true">
							<circle cx="10.5" cy="10.5" r="7" />
							<path d="m16 16 5 5" />
						</svg>
						{!compact.value ? (
							<>
								{t("showcase.find")}
								<kbd>{navigator.platform.includes("Mac") ? "⌘ K" : "Ctrl K"}</kbd>
							</>
						) : null}
					</button>
					{compact.value ? null : tools}
				</header>
				<div class="wrap layout">
					{compact.value ? (
						<dialog
							ref="sheet"
							class="sheet ti-glass"
							aria-label={t("showcase.nav.contents")}
							onClick={(event) => {
								if (event.target === sheet.value) sheet.value?.close()
							}}
						>
							<div>
								<header>
									{tools}
									<button class="close ti-light" type="button" onClick={() => sheet.value?.close()}>
										{t("showcase.close")}
									</button>
								</header>
								{contents}
							</div>
						</dialog>
					) : (
						contents
					)}
					<main id="main" tabindex="-1">
						<section id="language" class="section" aria-labelledby="language-title">
							<header class="section__head intro">
								<h1 id="language-title">{t("showcase.guide.title")}</h1>
								<p>{t("app.description")}</p>
								<nav class="paths" aria-label={t("showcase.guide.paths")}>
									{(["components", "start"] as const).map((id) => (
										<a
											class={["ti-light", { "ti-glass": id === "start" }]}
											key={id}
											onClick={follow}
											href={"#" + id}
										>
											{t("showcase.guide.routes." + id)}
											{id === "components" ? <span aria-hidden="true">{"→"}</span> : null}
										</a>
									))}
								</nav>
							</header>
						</section>
						<VisualFoundations />
						<LayoutGuide />
						<InteractionGuide />
						<section id="content" class="section" aria-labelledby="content-title">
							<header class="section__head">
								<h2 id="content-title">{t("showcase.nav.content")}</h2>
								<p>{t("showcase.content.lede")}</p>
							</header>
							<article class="rule">
								<h3>{t("showcase.content.states")}</h3>
								<p>{t("showcase.content.hint")}</p>
								<div class="copy-table">
									{["empty", "nothing", "offline", "denied"].map((state) => (
										<div key={state}>
											<h4>{t(`showcase.content.${state}.name`)}</h4>
											<div>
												<strong>{t(`showcase.content.${state}.title`)}</strong>
												<p>{t(`showcase.content.${state}.body`)}</p>
												<code>{t(`showcase.content.${state}.action`)}</code>
											</div>
											<p>{t(`showcase.content.${state}.why`)}</p>
										</div>
									))}
								</div>
							</article>
							<article class="rule">
								<h3>{t("showcase.content.locale")}</h3>
								<p>{t("showcase.content.localeHint")}</p>
								<dl class="translations">
									{samples.map(({ lang, date, size }) => (
										<div key={lang}>
											<dt>
												<code>{lang}</code>
											</dt>
											<dd lang={lang} dir="auto">
												{date}
											</dd>
											<dd lang={lang} dir="auto">
												{size}
											</dd>
										</div>
									))}
								</dl>
							</article>
						</section>
						<AccessibilityGuide />
						{Object.entries(choices).map(([id, components]) => (
							<section id={id} key={id} class="section task" aria-labelledby={`${id}-title`}>
								<header class="section__head">
									<h2 id={`${id}-title`}>{t(`showcase.nav.${id}`)}</h2>
									<p>{t(`showcase.tasks.${id}.intro`)}</p>
								</header>
								<ol>
									{["first", "next", "last"].map((step) => (
										<li key={step}>{t(`showcase.tasks.${id}.${step}`)}</li>
									))}
								</ol>
								<div class="guidance">
									<div>
										{[1, 2, 3].map((n) => (
											<article key={n}>
												<h3>{t(`showcase.tasks.${id}.title${n}`)}</h3>
												<p>{t(`showcase.tasks.${id}.body${n}`)}</p>
											</article>
										))}
									</div>
									<aside aria-labelledby={`${id}-choices`}>
										<h3 id={`${id}-choices`}>{t("showcase.tasks.related")}</h3>
										{components.map((name) => (
											<div key={name}>
												<a
													onClick={follow}
													href={`?component=${name}&lang=${locale.value}&theme=${mode.value}#components`}
												>
													{name}
												</a>
												<p>{t(`showcase.tasks.choices.${name}`)}</p>
											</div>
										))}
									</aside>
								</div>
								<dl>
									{["good", "bad", "test"].map((key) => (
										<div key={key}>
											<dt>{t(`showcase.tasks.${key}`)}</dt>
											<dd>{t(`showcase.tasks.${id}.${key}`)}</dd>
										</div>
									))}
								</dl>
							</section>
						))}
						<IntegrationGuide />
						<section id="components" class="section" aria-labelledby="components-title">
							<header class="section__head">
								<h2 id="components-title">{t("showcase.nav.components")}</h2>
								<p>{t("showcase.components.lede")}</p>
							</header>
							{workshopVisible.value ? (
								<ComponentWorkshop
									selected={selected.value}
									onSelect={(name: string) => {
										selected.value = name
									}}
								/>
							) : null}
						</section>
					</main>
				</div>
				<footer class="site-footer">
					<div class="wrap site-footer__inner">
						<p class="site-footer__brand">
							<TiLogo size={20} />
							<span>{t("showcase.footer.note")}</span>
						</p>
						<nav aria-label={t("showcase.footer.links")}>
							<a href="https://github.com/Sn0wo2/teal-ink">{"GitHub"}</a>
							<a href="https://www.npmjs.com/package/@teal-ink/vue">{"npm"}</a>
							<a href="#top">{t("showcase.footer.top")}</a>
						</nav>
					</div>
				</footer>
			</div>
		)
	}
})
</script>

<style scoped lang="stylus">
@css {
@layer docs-reset {
  main :deep(.section:not(#components) :where(h1, h2, h3, h4, p, dl, dd)),
  main :deep(.section__head > *) { margin: 0; }
}
}

.showcase
	--gutter: var(--ti-space-8)
	--panel-inset: unquote('clamp(16px, 2.2vw, 28px)')
	color: var(--ti-color-text)
	overflow-wrap: anywhere
	padding-top: var(--doc-top)
	isolation: isolate
	&::after
		content: ""
		position: fixed
		inset: 0 0 auto
		z-index: 9
		height: calc(var(--doc-top) + 36px)
		background: var(--ti-color-canvas)
		mask-image: linear-gradient(black var(--doc-top), transparent)
		pointer-events: none

.wrap
	width: unquote("min(1296px, 100% - 2 * var(--gutter))")
	margin-inline: auto

main :deep(code)
	font-family: var(--ti-font-mono)

.skip-link
	position: fixed
	top: var(--ti-space-3)
	left: var(--ti-space-3)
	z-index: 20
	padding: var(--ti-space-3)
	border: 1px solid var(--ti-color-border-strong)
	border-radius: var(--ti-radius-control)
	background: var(--ti-color-raised)
	color: var(--ti-color-text)
	transform: translateY(calc(-100% - var(--ti-space-6)))
	&:focus
		transform: none

.site-header
	--ti-glass-tint: 78%
	position: sticky
	top: var(--doc-top)
	z-index: 10
	display: grid
	align-items: center
	grid-template-columns: 1fr minmax(18rem, 28rem) 1fr
	gap: var(--ti-space-4)
	padding: var(--ti-space-2)
	border-radius: var(--ti-radius-pill)

.site-tools, .brand, .site-header button, .sheet header, .close, .locale
	display: flex
	align-items: center

.site-tools
	justify-self: end
	gap: var(--ti-space-2)

.brand
	justify-self: start
	--ti-logo-accent: var(--ti-palette-teal)
	gap: var(--ti-space-2)
	padding-inline: var(--ti-space-3)
	min-height: 44px
	color: var(--ti-color-text)
	border-radius: var(--ti-radius-pill)
	text-decoration: none

	@media (prefers-reduced-transparency: no-preference) and (prefers-contrast: no-preference) and (forced-colors: none)
		svg
			overflow: visible
		:deep(path:last-child)
			filter: drop-shadow(0 0 4px #39c5bb80)
			transition: filter var(--ti-motion-duration) var(--ti-motion-easing)
		&:is(:hover, :focus-visible) :deep(path:last-child)
			filter: drop-shadow(0 0 5px #39c5bbb3)

.brand__name
	font: unquote("550 1.25rem / 1 var(--ti-font-serif)")

.find, .close, .locale, .chapter-picker
	justify-content: center
	gap: var(--ti-space-3)
	min-width: 44px
	min-height: 44px
	padding-inline: var(--ti-space-4)
	font: inherit
	font-weight: 500
	color: inherit
	background: transparent
	border-radius: var(--ti-radius-pill)
	border: 0
	cursor: pointer
	&:hover
		background-color: var(--ti-color-selection)

.find
	justify-content: start
	background-color: var(--ti-well)
	font-weight: 400
	color: var(--ti-color-text)
	kbd
		margin-inline-start: auto
		font: inherit
		font-size: var(--ti-font-size-label)

.find svg, .contents svg
	width: 19px
	height: 19px
	flex: none
	fill: none
	stroke: currentColor
	stroke-width: 1.75
	stroke-linecap: round
	stroke-linejoin: round

.layout
	display: grid
	grid-template-columns: 16rem minmax(0, 1fr)
	gap: unquote('clamp(40px, 5.6vw, 88px)')
	align-items: start
	margin-top: var(--ti-space-6)

.contents
	position: sticky
	top: var(--doc-offset)
	max-height: calc(100dvh - var(--doc-offset) - 16px)
	overflow-y: auto
	padding: var(--ti-space-3)
	border-radius: calc(var(--ti-radius-surface) + var(--ti-space-1))
	overscroll-behavior: contain
	scrollbar-width: thin
	scroll-padding: var(--ti-space-2)
	div + div
		margin-top: var(--ti-space-4)
	p
		margin: 0
		padding: 0 var(--ti-space-3) var(--ti-space-1)
		font-size: var(--ti-font-size-label)
		font-weight: 550
		color: var(--ti-color-text-secondary)
	a
		display: flex
		align-items: center
		gap: var(--ti-space-3)
		padding: var(--ti-space-1) var(--ti-space-3)
		min-height: unquote("clamp(32px, 4.2vh, 38px)")
		line-height: 1.4
		color: inherit
		text-decoration: none
		border-radius: var(--ti-radius-control)
		@media (pointer: coarse)
			min-height: 44px
		&:hover
			background-color: var(--ti-well)
		&[aria-current]
			background-color: var(--ti-color-selection)
			color: var(--ti-color-on-selection)
			font-weight: 600
			svg
				color: var(--ti-color-accent-text)
				stroke-width: 2
	svg
		color: var(--ti-color-text-secondary)
		width: 17px
		height: 17px

main :deep(summary)
	cursor: pointer
	width: fit-content
	padding-block: var(--ti-space-3)
	min-height: 44px
	border-radius: var(--ti-space-2)
	color: var(--ti-color-accent-text)

main :deep(.demo)
	min-width: 0
	margin-top: var(--ti-space-6)
	padding: var(--panel-inset)
	border-radius: var(--ti-radius-surface)
	corner-shape: var(--ti-corner-shape)
	background-color: var(--ti-color-surface)
	color: var(--ti-color-text)
	line-height: var(--ti-line-height-body)
	.n-button
		min-width: 44px
		min-height: 44px

main :deep(.demo__head)
	display: flex
	flex-wrap: wrap
	align-items: center
	justify-content: space-between
	gap: var(--ti-space-3)
	min-width: 0

main :deep(.demo__label), main :deep(.demo__title)
	color: var(--ti-color-text)
	font: unquote("600 1rem / 1.45 var(--ti-font-sans)")

main :deep(.demo__note), main :deep(.demo__tip)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-body)
	line-height: 1.55
	text-wrap: pretty

main :deep(.rule + .rule)
	margin-top: var(--ti-space-12)

main :deep(.rule)
	line-height: var(--ti-line-height-body)
	> h3
		margin-bottom: var(--ti-space-2)
		font-size: 1.25rem
		font-weight: 550
	> p
		max-width: 40rem
		font-size: 1rem
		line-height: 1.8
		text-wrap: pretty

.copy-table, .translations
	padding-top: var(--ti-space-4)
	> div
		display: grid
		grid-template-columns: minmax(7rem, 1fr) 2fr 2fr
		gap: var(--ti-space-4)
		padding-block: var(--ti-space-4)
		border-block-start: 1px solid var(--ti-color-border)
	code
		color: var(--ti-color-accent-text)
	h4
		font-weight: 500
	p
		color: var(--ti-color-text-secondary)
	@media (max-width: 640px)
		> div
			grid-template-columns: minmax(0, 1fr)
			gap: var(--ti-space-2)

.paths
	display: flex
	flex-wrap: wrap
	gap: var(--ti-space-3)
	margin-top: var(--ti-space-3)
	a
		display: inline-flex
		align-items: center
		justify-content: center
		gap: var(--ti-space-3)
		padding-inline: var(--ti-space-6)
		min-height: 48px
		font-size: 1rem
		border-radius: var(--ti-radius-pill)
		color: var(--ti-color-text)
		text-decoration: none
		font-weight: 550
		transition: background-color var(--ti-motion-duration) var(--ti-motion-easing), scale var(--ti-motion-duration) var(--ti-motion-move)
		&:active
			scale: .98
		&:first-child
			color: var(--ti-color-on-accent)
			background-color: var(--ti-color-accent)
			box-shadow: 0 6px 18px #39c5bb30, inset 0 1px 0 #ffffff61
			&:hover
				background-color: var(--ti-color-accent-hover)
			&:active
				background-color: var(--ti-color-accent-pressed)
		span
			font-size: 1.25rem
			line-height: 1
			transition: translate var(--ti-motion-duration) var(--ti-motion-easing)
		&:hover span
			translate: 3px 0

.finder, .sheet
	--ti-glass-tint: 90%
	width: unquote("min(38rem, 100% - 24px)")
	max-width: none
	margin: 10dvh auto auto
	border: 0
	padding: 0
	border-radius: var(--ti-radius-surface)
	background: var(--ti-color-raised)
	color: var(--ti-color-text)
	&[open]
		animation: appear var(--ti-motion-duration) var(--ti-motion-easing)
	&::backdrop
		background: rgba(10, 22, 22, 0.32)

.finder
	nav
		overflow-y: auto
		max-height: 55dvh
		overscroll-behavior: contain
		padding: var(--ti-space-3)
	a
		display: flex
		align-items: center
		justify-content: space-between
		gap: var(--ti-space-3)
		padding: var(--ti-space-3)
		border-radius: var(--ti-radius-control)
		text-decoration: none
		color: inherit
		min-height: 44px
		&:hover, &:focus-visible
			background: var(--ti-color-selection)
	small
		color: var(--ti-color-text-secondary)

.finder__bar
	display: flex
	padding: var(--ti-space-4)
	gap: var(--ti-space-3)
	border-bottom: 1px solid var(--ti-color-border)
	input
		flex: 1
		min-width: 0
		padding-inline: var(--ti-space-3)
		border: 0
		border-radius: var(--ti-radius-control)
		background: transparent
		color: inherit
		font: inherit
		font-size: 1rem

:global(html:has(.finder[open], .sheet[open]))
	overflow: hidden


main:focus
	outline: none

#components
	min-height: calc(100svh - var(--doc-offset))

h1
	font: unquote("550 clamp(2.625rem, 5.5vw, 5rem) / 1.18 var(--ti-font-serif)")
	letter-spacing: -.035em

#language
	padding-block: unquote("clamp(40px, 5vw, 80px) clamp(52px, 6vw, 96px)")

#language .intro
	gap: var(--ti-space-5)
	margin-bottom: 0
	p
		max-width: 30em
		color: var(--ti-color-text)
		font-size: unquote("clamp(1.125rem, 1.6vw, 1.375rem)")
		line-height: 1.65
		text-wrap: balance

main :deep(#colors)
	padding-top: 0

main :deep(.section + .section:not(#colors))
	border-top: 1px solid var(--ti-color-border-subtle)

main :deep(.section:focus), main :deep(.rule > h3:focus), main :deep(.demo__title:focus), main :deep(.light-stage:focus)
	outline: none

main :deep(.section)
	padding-block: var(--ti-space-16)

main :deep(.section__head)
	display: grid
	gap: var(--ti-space-3)
	margin-bottom: var(--ti-space-8)
	text-wrap: balance
	h2
		font: unquote("550 clamp(1.875rem, 2.8vw, 2.5rem) / var(--ti-line-height-heading) var(--ti-font-serif)")
	p
		max-width: 38em
		font-size: 1.125rem
		color: var(--ti-color-text-secondary)
		line-height: var(--ti-line-height-body)
		text-wrap: pretty

main :deep(.command)
	display: flex
	align-items: center
	justify-content: space-between
	gap: var(--ti-space-3)
	min-width: 0
	padding: var(--ti-space-2) var(--ti-space-4)
	background: var(--ti-color-surface)
	flex-wrap: wrap
	border-radius: var(--ti-radius-control)
	.n-button
		min-height: 44px
	code
		font-size: var(--ti-font-size-label)

.guidance
	display: grid
	grid-template-columns: minmax(0, 2fr) minmax(14rem, 1fr)
	gap: var(--ti-space-8)
	align-items: start
	margin-block: var(--ti-space-8)
	aside
		font-size: var(--ti-font-size-body)
		p
			color: var(--ti-color-text-secondary)
	a
		display: inline-flex
		align-items: center
		min-height: 44px
		color: var(--ti-color-accent-text)
		font-family: var(--ti-font-mono)
		text-underline-offset: 4px
	@media (max-width: 760px)
		grid-template-columns: minmax(0, 1fr)

.task
	font-size: 1rem
	line-height: 1.8
	text-wrap: pretty
	h3
		font-size: 1.1875rem
	dt
		font-size: .875rem
		color: var(--ti-color-text-secondary)
	ol, dl
		display: grid
		grid-template-columns: unquote("repeat(auto-fit, minmax(min(100%, 13rem), 1fr))")
		gap: var(--ti-space-4)
		margin: 0
		padding: 0
	ol
		padding: var(--ti-space-4)
		background: var(--ti-color-surface)
		border-radius: var(--ti-radius-surface)
	li
		list-style-position: inside
		&::marker
			color: var(--ti-color-accent-text)
	article + article
		margin-top: var(--ti-space-6)
	h3, dt
		font-weight: 600
		padding-bottom: var(--ti-space-1)
	dl > div:last-child
		grid-column: unquote("1 / -1")
		border-top: 1px solid var(--ti-color-border)
		padding-top: var(--ti-space-4)

.site-footer
	border-top: 1px solid var(--ti-color-border)

.site-footer__inner
	display: flex
	flex-wrap: wrap
	align-items: center
	justify-content: space-between
	gap: var(--ti-space-4)
	padding-block: var(--ti-space-6)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	nav
		display: flex
		flex-wrap: wrap
		gap: var(--ti-space-6)
	a
		display: inline-flex
		align-items: center
		min-height: 44px
		color: inherit
		text-decoration: none
		text-underline-offset: 4px
		&:hover
			color: var(--ti-color-text)
			text-decoration: underline

.site-footer__brand
	--ti-logo-accent: var(--ti-palette-teal)
	display: inline-flex
	align-items: center
	gap: var(--ti-space-3)

.sheet
	margin: auto auto unquote("max(12px, env(safe-area-inset-bottom))")
	max-height: calc(100dvh - var(--ti-space-6))
	header
		justify-content: space-between
		padding: var(--ti-space-2)
		gap: var(--ti-space-1)
		flex-wrap: wrap
		border-bottom: 1px solid var(--ti-color-border-subtle)
		.close
			margin-inline-start: auto
	.contents
		position: static
		max-height: unquote("min(66dvh, 100dvh - 120px)")
		border-radius: 0
		a
			min-height: 44px
	@media (min-width: 560px)
		.contents
			display: grid
			grid-template-columns: repeat(2, minmax(0, 1fr))
			gap: var(--ti-space-4)
			div + div
				margin: 0

.opening
	position: fixed
	inset: 0
	z-index: 10000
	display: flex
	align-items: center
	justify-content: center
	gap: var(--ti-space-4)
	background: var(--ti-color-canvas)
	color: var(--ti-color-text)
	--ti-logo-accent: var(--ti-palette-teal)
	font: unquote("550 clamp(36px, 6vw, 54px) / 1.2 var(--ti-font-serif)")
	animation: opening-exit 420ms 1250ms var(--ti-motion-move) forwards
	svg
		overflow: visible
	:deep(path)
		transform-box: fill-box
		transform-origin: right bottom
		animation: unfold 840ms var(--ti-motion-settle) backwards
	:deep(path:last-child)
		transform-origin: left bottom
		animation-delay: 140ms
		filter: drop-shadow(0 0 6px #39c5bb66)
	span
		animation: appear 620ms 340ms var(--ti-motion-easing) backwards

@keyframes unfold
	from
		opacity: 0
		transform: perspective(160px) rotateY(84deg) translateY(6px)
	to
		opacity: 1
		transform: perspective(160px) rotateY(0) translateY(0)

@keyframes opening-exit
	to
		opacity: 0
		visibility: hidden

@media (prefers-reduced-motion: reduce)
	.opening
		display: none

@keyframes appear
	from
		opacity: 0
		translate: 0 10px
		scale: .985

@media (max-width: 1100px)
	.layout
		grid-template-columns: minmax(0, 1fr)
		gap: 0
		margin-top: var(--ti-space-3)
	.site-header
		grid-template-columns: 1fr minmax(0, auto) 1fr
		padding: var(--ti-space-2)
		gap: var(--ti-space-1)
	.find
		justify-content: center
		justify-self: end
		padding: 0
		color: var(--ti-color-text)
	.chapter-picker
		min-width: 0
		span
			overflow: hidden
			text-overflow: ellipsis
			white-space: nowrap
		&::after
			content: ""
			width: 7px
			height: 7px
			border-right: 1.75px solid currentColor
			border-bottom: 1.75px solid currentColor
			transform: translateY(-2px) rotate(45deg)
			flex: none

@media (max-width: 720px)
	.showcase
		--gutter: var(--ti-space-5)
	.site-header
		width: calc(100% - 24px)
		grid-template-columns: 44px minmax(0, 1fr) 44px
	.brand
		padding: 0
		width: 44px
		justify-content: center
	.brand__name
		display: none
	.chapter-picker
		justify-self: center
		max-width: 100%
	.paths
		gap: var(--ti-space-2)
		a
			padding-inline: var(--ti-space-4)
			font-size: .9375rem

	main
		& :deep(.section)
			padding-block: var(--ti-space-8)
		& :deep(.section__head p)
			font-size: 1rem

@media (max-width: 360px)
	.paths a
		padding-inline: var(--ti-space-3)
		gap: var(--ti-space-2)
	.paths span
		display: none
	.sheet
		.site-tools
			gap: 0
		.locale, .close
			padding-inline: var(--ti-space-2)

@media (prefers-reduced-motion: reduce)
	.paths a:active, .paths a:hover span
		scale: none
		translate: none
</style>
