<script lang="tsx">
import { TiButton, NRadioButton, NRadioGroup, TiInput, TiLogo } from "@teal-ink/vue"
import { colorGroups, colorVariables, createCssVariables, foundations, palette, themes } from "@teal-ink/vue/tokens"
import { defineComponent, ref } from "vue"
import { useI18n } from "vue-i18n"

import { useCopy } from "../utils/clipboard"

export default defineComponent(() => {
	const { t } = useI18n()
	const copy = useCopy()
	const base = import.meta.env.BASE_URL
	const ratio = ref("16/9")
	const specimen = ref("")
	const leading = ref(Number(foundations.lineHeightBody))
	const format = ref("token")
	const copyLabel = (name: string, value: string) => t("common.copyValue", { value: `${name} ${value}` })
	return () => (
		<>
			<section id="colors" class="section" aria-labelledby="colors-title">
				<header class="section__head">
					<h2 id="colors-title">{t("showcase.colors.title")}</h2>
					<p>{t("showcase.colors.lede")}</p>
				</header>
				<div class="palette" aria-describedby="palette-hint">
					{(Object.keys(palette) as (keyof typeof palette)[]).map((name) => (
						<button
							key={name}
							type="button"
							class="swatch"
							aria-label={copyLabel(t(`showcase.palette.colors.${name}`), palette[name])}
							onClick={() => copy(palette[name])}
						>
							<span class="swatch__color" style={{ backgroundColor: palette[name] }} />
							<span>{t(`showcase.palette.colors.${name}`)}</span>
							<code class="swatch__value">{palette[name]}</code>
						</button>
					))}
				</div>
				<p id="palette-hint">{t("showcase.palette.hint")}</p>
				<div class="role-tools">
					<p id="copy-format">{t("showcase.colors.copyHint")}</p>
					<NRadioGroup v-model:value={format.value} aria-labelledby="copy-format" name="copy-format">
						<NRadioButton value="token">{t("showcase.colors.token")}</NRadioButton>
						<NRadioButton value="hex">{t("showcase.colors.hex")}</NRadioButton>
					</NRadioGroup>
				</div>
				<div class="modes">
					{(["light", "dark"] as const).map((mode) => (
						<section
							key={mode}
							class="mode"
							style={createCssVariables(mode)}
							aria-labelledby={`mode-${mode}`}
						>
							<header class="mode__head">
								<h3 id={`mode-${mode}`}>{t(`showcase.colors.${mode}.title`)}</h3>
								<p>{t(`showcase.colors.${mode}.note`)}</p>
							</header>
							{(Object.keys(colorGroups) as (keyof typeof colorGroups)[]).map((group) => (
								<div key={group} class="mode__group">
									<h4>{t(`showcase.colors.groups.${group}`)}</h4>
									<ul class="tiles">
										{colorGroups[group].map((role) => (
											<li key={role}>
												<button
													type="button"
													class="tile"
													aria-label={copyLabel(
														t(`showcase.colors.roles.${role}`),
														format.value === "token"
															? `var(${colorVariables[role]})`
															: themes[mode][role],
													)}
													onClick={() => {
														copy(
															format.value === "token"
																? `var(${colorVariables[role]})`
																: themes[mode][role],
														)
													}}
												>
													<span
														class="sample"
														data-role={role}
														style={{ "--sample": themes[mode][role] }}
													/>
													<span class="tile__name">{t(`showcase.colors.roles.${role}`)}</span>
													<code class="tile__value">{themes[mode][role]}</code>
													<code class="tile__value">
														{colorVariables[role].replace("--ti-color-", "")}
													</code>
												</button>
											</li>
										))}
									</ul>
								</div>
							))}
						</section>
					))}
				</div>
			</section>
			<section id="type" class="section" aria-labelledby="type-title">
				<header class="section__head">
					<h2 id="type-title">{t("showcase.type.title")}</h2>
					<p>{t("showcase.type.lede")}</p>
				</header>
				<TiInput
					v-model={specimen.value}
					label={t("showcase.type.preview")}
					placeholder={t("showcase.type.sans.sample")}
					clearable
					maxlength={80}
				/>
				<dl class="faces">
					<div class="face">
						<dt>
							<span class="face__family">{"Noto Serif SC"}</span>
							<code>{"--ti-font-serif"}</code>
							<span>{t("showcase.type.serif.usage")}</span>
						</dt>
						<dd class="face__sample face__sample--serif">
							{specimen.value || t("showcase.type.serif.sample")}
						</dd>
					</div>
					<div class="face">
						<dt>
							<span class="face__family">{"Noto Sans SC"}</span>
							<code>{"--ti-font-sans"}</code>
							<span>{t("showcase.type.sans.usage")}</span>
						</dt>
						<dd class="face__sample face__sample--sans">
							<p style={{ lineHeight: leading.value }}>
								{specimen.value || t("showcase.type.sans.sample")}
							</p>
							<div class="leading">
								<span>
									{t("showcase.type.leading")} {leading.value.toFixed(1)}
								</span>
								<input
									type="range"
									value={leading.value}
									min="1.2"
									max="2.4"
									step="0.1"
									aria-label={t("showcase.type.leading")}
									onInput={(event) =>
										(leading.value = (event.currentTarget as HTMLInputElement).valueAsNumber)
									}
								/>
								<TiButton
									variant="text"
									onClick={() => (leading.value = Number(foundations.lineHeightBody))}
								>
									{t("showcase.type.defaultLeading")}
								</TiButton>
							</div>
						</dd>
					</div>
					<div class="face">
						<dt>
							<span class="face__family">{"Noto Sans Mono"}</span>
							<code>{"--ti-font-mono"}</code>
							<span>{t("showcase.type.mono.usage")}</span>
						</dt>
						<dd class="face__sample face__sample--mono">
							{specimen.value || "const count = 4820 · 08:30"}
						</dd>
					</div>
				</dl>
				<dl class="sizes">
					{(["Display", "Heading", "Body", "Label", "Caption"] as const).map((size) => (
						<div key={size}>
							<dt>
								<code>
									{"--ti-font-size-"}
									{size.toLowerCase()}
								</code>
							</dt>
							<dd>{foundations[`fontSize${size}`]}</dd>
							<dd style={{ fontSize: foundations[`fontSize${size}`] }}>
								{specimen.value || t("showcase.type.scale")}
							</dd>
						</div>
					))}
				</dl>
			</section>
			<section id="imagery" class="section" aria-labelledby="imagery-title">
				<header class="section__head">
					<h2 id="imagery-title">{t("showcase.nav.imagery")}</h2>
					<p>{t("showcase.imagery.lede")}</p>
				</header>
				<article class="rule">
					<h3>{t("showcase.imagery.brand")}</h3>
					<p>{t("showcase.imagery.clearance")}</p>
					<div class="marks">
						{[24, 48, 96].map((size) => (
							<figure key={size}>
								<TiLogo size={size} style={{ padding: `${size / 4}px` }} />
								<figcaption>
									<code>
										{size}
										{" px · "}
										{size / 4}
										{" px"}
									</code>
								</figcaption>
							</figure>
						))}
					</div>
					<div class="downloads">
						{["zh", "en"].map((lang) => (
							<a key={lang} href={`${base}brand/logo-horizontal-${lang}.svg`} download>
								{t(`showcase.imagery.${lang}`)}
								{" ↓ SVG "}
							</a>
						))}
					</div>
				</article>
				<article class="rule">
					<h3>{t("showcase.imagery.crop")}</h3>
					<p id="crop-hint">{t("showcase.imagery.hint")}</p>
					<div class="crop">
						<img
							src={`${base}images/landscape.svg`}
							alt={t("showcase.imagery.alt")}
							style={{ aspectRatio: ratio.value }}
						/>
						<div>
							<NRadioGroup v-model:value={ratio.value} aria-labelledby="crop-hint" name="image-ratio">
								{["16/9", "1/1", "4/5"].map((value) => (
									<NRadioButton key={value} value={value}>
										{value.replace("/", ":")}
									</NRadioButton>
								))}
							</NRadioGroup>
							<p>{t("showcase.imagery.caption")}</p>
							<code>
								{"object-fit: cover;"}
								<br />
								{"object-position: 50% 80%;"}
							</code>
							<p>{t("showcase.imagery.access")}</p>
						</div>
					</div>
				</article>
			</section>
		</>
	)
})
</script>

<style scoped lang="stylus">
.marks, .crop
	display: grid
	grid-template-columns: unquote("repeat(auto-fit, minmax(min(100%, 10rem), 1fr))")
	gap: var(--ti-space-6)
	margin-top: var(--ti-space-4)
	padding: var(--panel-inset)
	border-radius: var(--ti-radius-surface)
	background: var(--ti-color-surface)

.marks
	--ti-logo-accent: var(--ti-palette-teal)
	figure
		display: grid
		justify-items: center
		align-content: end
		gap: var(--ti-space-3)
		margin: 0
	svg
		box-sizing: content-box
		outline: 1px dashed var(--ti-color-border-strong)

.downloads
	display: flex
	gap: var(--ti-space-4)
	flex-wrap: wrap
	a
		display: inline-flex
		align-items: center
		min-height: 44px
		text-underline-offset: 4px
		color: var(--ti-color-accent-text)

.crop
	grid-template-columns: unquote("repeat(auto-fit, minmax(min(100%, 15rem), 1fr))")
	align-items: center
	img
		width: 100%
		max-width: 320px
		justify-self: center
		object-fit: cover
		object-position: 50% 80%
		border-radius: var(--ti-radius-control)
	> div
		display: grid
		justify-items: start
		gap: var(--ti-space-4)
	code
		color: var(--ti-color-text-secondary)

.palette
	--swatch-size: unquote("clamp(84px, 8vw, 120px)")
	position: relative
	display: grid
	grid-template-columns: repeat(7, minmax(0, 1fr))
	margin-bottom: var(--ti-space-4)
	&::before
		content: ""
		position: absolute
		inset: 0 0 auto
		height: var(--swatch-size)
		border-radius: var(--ti-radius-surface)
		box-shadow: var(--ti-shadow-floating)
		pointer-events: none

#palette-hint
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-body)
	margin-bottom: var(--ti-space-12)

.swatch, .tile
	display: grid
	align-content: start
	width: 100%
	padding: 0
	border: 0
	border-radius: var(--ti-radius-control)
	background: none
	color: inherit
	font: inherit
	text-align: left
	cursor: pointer

.swatch
	font-weight: 500
	text-align: center
	border-radius: var(--ti-radius-control)
	&:first-child .swatch__color
		border-start-start-radius: var(--ti-radius-surface)
		border-end-start-radius: var(--ti-radius-surface)
	&:last-child .swatch__color
		border-start-end-radius: var(--ti-radius-surface)
		border-end-end-radius: var(--ti-radius-surface)
	&:focus-visible
		z-index: 1

.swatch__color
	height: var(--swatch-size)
	margin-bottom: var(--ti-space-3)
	transition: transform var(--ti-motion-duration) var(--ti-motion-easing), border-radius var(--ti-motion-duration) var(--ti-motion-easing)
	@supports (transition-timing-function: linear(0, 1))
		transition-timing-function: var(--ti-motion-settle)
		transition-duration: var(--ti-motion-spring-duration)

@media (hover: hover) and (prefers-reduced-motion: no-preference)
	.swatch:hover .swatch__color
		transform: translateY(-6px)
		border-radius: var(--ti-radius-control)
	.swatch:active .swatch__color
		transform: scale(.96)

.swatch__value, .tile__value
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	font-weight: 400
	line-height: 1.6

.role-tools
	display: flex
	align-items: center
	flex-wrap: wrap
	gap: var(--ti-space-4)
	justify-content: space-between
	margin-bottom: var(--ti-space-4)

.modes
	display: grid
	grid-template-columns: repeat(2, minmax(0, 1fr))
	gap: var(--ti-space-6)

.mode
	display: grid
	align-content: start
	gap: var(--ti-space-6)
	min-width: 0
	padding: var(--ti-space-6)
	border-radius: var(--ti-radius-surface)
	corner-shape: var(--ti-corner-shape)
	background: var(--ti-color-surface)
	color: var(--ti-color-text)

.mode__head
	h3
		font: unquote("400 1.25rem / 1.3 var(--ti-font-serif)")
	p
		margin-top: var(--ti-space-1)
		color: var(--ti-color-text-secondary)
		font-size: var(--ti-font-size-label)

.mode__group h4
	margin-bottom: var(--ti-space-3)
	color: var(--ti-color-text-secondary)
	font-size: var(--ti-font-size-label)
	font-weight: 500

.tiles
	display: grid
	grid-template-columns: repeat(auto-fill, minmax(84px, 1fr))
	gap: var(--ti-space-4)
	margin: 0
	padding: 0
	list-style: none

.tile__name
	font-size: var(--ti-font-size-label)
	line-height: 1.4

.sample
	display: grid
	place-items: center
	height: 44px
	margin-bottom: var(--ti-space-2)
	border: 1px solid var(--ti-color-border)
	border-radius: var(--ti-radius-control)
	corner-shape: var(--ti-corner-shape)
	background: var(--sample)
	transition: border-color var(--ti-motion-duration) var(--ti-motion-easing)
	&[data-role='text'], &[data-role='textSecondary'], &[data-role='accentText'], &[data-role='onAccent'], &[data-role='onSelection'], &[data-role='success'], &[data-role='info'], &[data-role='warning'], &[data-role='error']
		background: var(--ti-color-canvas)
		color: var(--sample)
		font: unquote("400 1.25rem / 1 var(--ti-font-serif)")
		&::after
			content: 'Aa'
	&[data-role='onAccent']
		background: var(--ti-color-accent)
	&[data-role='onSelection']
		background: var(--ti-color-selection)
	&[data-role^='border']
		border: 2px solid var(--sample)
		background: var(--ti-color-canvas)
	&[data-role='focus']
		height: 36px
		margin: var(--ti-space-1) var(--ti-space-1) var(--ti-space-3)
		outline: 2px solid var(--sample)
		outline-offset: 2px
		background: var(--ti-color-canvas)

.tile:hover .sample:not([data-role^='border'])
	border-color: var(--ti-color-border-strong)

.sizes div
	display: grid
	grid-template-columns: unquote("repeat(auto-fit, minmax(min(100%, 13rem), 1fr))")
	gap: var(--ti-space-3)
	align-items: baseline
	padding-block: var(--ti-space-4)
	border-bottom: 1px solid var(--ti-color-border)

.sizes dd:last-child
	line-height: var(--ti-line-height-heading)

.faces
	display: grid
	margin-top: var(--ti-space-6)

.leading
	display: flex
	align-items: center
	flex-wrap: wrap
	gap: var(--ti-space-4)
	margin-top: var(--ti-space-4)
	font-size: var(--ti-font-size-label)
	font-variant-numeric: tabular-nums
	input
		flex: 1 1 9rem
		min-width: 0
		min-height: 44px
		margin: 0
		accent-color: var(--ti-color-accent-text)

.face
	display: grid
	grid-template-columns: minmax(180px, 0.3fr) minmax(0, 1fr)
	gap: var(--ti-space-10)
	padding-block: var(--ti-space-8)
	border-top: 1px solid var(--ti-color-border-subtle)
	&:first-child
		padding-top: 0
		border-top: 0
	dt
		display: grid
		align-content: start
		gap: var(--ti-space-1)
		color: var(--ti-color-text-secondary)
		font-size: var(--ti-font-size-label)
	code
		font-size: var(--ti-font-size-label)

.face__family
	color: var(--ti-color-text)
	font-size: var(--ti-font-size-body)
	font-weight: 500

.face__sample, .sizes dd:last-child
	min-width: 0
	overflow-wrap: anywhere

.face__sample--serif
	font: unquote("400 clamp(2rem, 4vw, 3rem) / 1.2 var(--ti-font-serif)")

.face__sample--sans
	max-width: 36em
	line-height: var(--ti-line-height-body)
	text-wrap: pretty

.face__sample--mono
	font: unquote("var(--ti-font-size-body) / 1.6 var(--ti-font-mono)")

@media (max-width: 860px)
	.modes
		grid-template-columns: minmax(0, 1fr)
	.face
		grid-template-columns: minmax(0, 1fr)
		gap: var(--ti-space-3)

@media (max-width: 720px)
	.mode
		padding: var(--ti-space-4)
	.palette
		grid-template-columns: repeat(12, minmax(0, 1fr))
		gap: var(--ti-space-4)
		.swatch
			grid-column: span 3
			&:nth-child(-n + 3)
				grid-column: span 4
		&::before
			display: none
		.swatch__color
			border-radius: var(--ti-radius-control)
			box-shadow: var(--ti-shadow-floating)
			height: 64px
			margin-bottom: var(--ti-space-2)
		.swatch__value
			font-size: var(--ti-font-size-caption)
</style>
