export const palette = {
	paper: "#faf9f5",
	ivory: "#f5f4ed",
	sand: "#e8e6dc",
	ink: "#141413",
	charcoal: "#292929",
	teal: "#39c5bb",
	sage: "#8a9a78",
} as const

export type TiColorMode = "light" | "dark" | "system"
export type TiTheme = Exclude<TiColorMode, "system">

export const foundations = {
	fontSans: '"Noto Sans SC Variable", "Noto Sans SC", "Noto Sans", sans-serif',
	fontSerif: '"Noto Serif SC Variable", "Noto Serif SC", "Noto Serif", serif',
	fontMono:
		'"Noto Sans Mono Variable", "Noto Sans Mono", "Noto Sans Mono CJK SC", "Noto Sans SC Variable", "Noto Sans SC", monospace',
	fontEmoji: '"Noto Color Emoji", "Noto Emoji", emoji',
	fontSizeCaption: "0.6875rem",
	fontSizeLabel: "0.75rem",
	fontSizeBody: "0.875rem",
	fontSizeHeading: "1.75rem",
	fontSizeDisplay: "clamp(2.75rem, 5vw, 4.25rem)",
	lineHeightBody: "1.7",
	lineHeightHeading: "1.28",
	lineHeightControl: "1.5",
	radiusControl: "16px",
	radiusSurface: "24px",
	radiusPill: "999px",
	cornerShape: "round",
	controlHeight: "36px",
	motionDuration: "160ms",
	motionThemeDuration: "360ms",
	motionEasing: "ease-out",
	motionExit: "cubic-bezier(0.4, 0, 1, 1)",
	motionMove: "cubic-bezier(0.4, 0, 0.2, 1)",
	motionSpringDuration: "360ms",
	glassBlur: "20px",
	glassTint: "84%",
	glassLight: "120deg",
	motionSettle:
		"linear(0, 0.0616, 0.1912, 0.3374, 0.4751, 0.594, 0.6916, 0.7689, 0.8288, 0.8743, 0.9084, 0.9337, 0.9523, 0.9658, 0.9756, 0.9826, 0.9877, 0.9913, 1)",
	motionBounce:
		"linear(0, 0.0653, 0.2121, 0.3862, 0.5547, 0.7, 0.8153, 0.9006, 0.9592, 0.9962, 1.0169, 1.0263, 1.0283, 1.0261, 1.0218, 1.0168, 1.0121, 1.0081, 1)",
} as const

export const themes = {
	light: {
		canvas: palette.paper,
		surface: palette.ivory,
		raised: palette.paper,
		text: palette.ink,
		textSecondary: "#575853",
		border: "#dedcd2",
		borderSubtle: "#dedcd28c",
		borderStrong: "#898980",
		accent: palette.teal,
		accentHover: "#60cfc7",
		accentPressed: "#30a79f",
		accentText: "#18756f",
		onAccent: palette.ink,
		support: palette.sage,
		selection: "#e0f2ee",
		onSelection: palette.ink,
		focus: "#18756f",
		success: "#265b19",
		info: "#74556f",
		warning: "#5a4815",
		error: "#7f2c28",
		shadowFloating: "0 2px 5px rgb(22 56 54 / 4%), 0 12px 36px rgb(22 56 54 / 8%)",
	},
	dark: {
		canvas: palette.ink,
		surface: "#242422",
		raised: palette.charcoal,
		text: palette.paper,
		textSecondary: "#c3c1b9",
		border: "#3f3f39",
		borderSubtle: "#faf9f51a",
		borderStrong: "#818078",
		accent: palette.teal,
		accentHover: "#60cfc7",
		accentPressed: "#30a79f",
		accentText: palette.teal,
		onAccent: palette.ink,
		support: palette.sage,
		selection: "#1d3835",
		onSelection: palette.paper,
		focus: palette.teal,
		success: "#7ab948",
		info: "#c2a0c2",
		warning: "#d1a041",
		error: "#ee8884",
		shadowFloating: "0 2px 5px rgb(0 0 0 / 14%), 0 14px 40px rgb(0 0 0 / 24%)",
	},
} as const

export const colorGroups = {
	surfaces: ["canvas", "surface", "raised", "text", "textSecondary"],
	accent: ["accent", "accentHover", "accentPressed", "accentText", "onAccent", "support"],
	lines: ["border", "borderStrong", "borderSubtle", "selection", "onSelection", "focus"],
	states: ["success", "info", "warning", "error"],
} as const satisfies Record<string, readonly (keyof typeof themes.light)[]>

const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

export const colorVariables = Object.freeze(
	Object.fromEntries(
		Object.keys(themes.light)
			.filter((role) => role !== "shadowFloating")
			.map((role) => [role, `--ti-color-${kebab(role)}`]),
	) as Record<Exclude<keyof typeof themes.light, "shadowFloating">, `--ti-color-${string}`>,
)

export function createCssVariables(theme: TiTheme): Record<`--ti-${string}`, string> {
	return Object.fromEntries([
		...Object.entries(palette).map(([key, value]) => [`--ti-palette-${key}`, value]),
		...Object.entries(foundations).map(([key, value]) => [`--ti-${kebab(key)}`, value]),
		...Object.entries(colorVariables).map(([role, variable]) => [
			variable,
			themes[theme][role as keyof typeof colorVariables],
		]),
		["--ti-shadow-floating", themes[theme].shadowFloating],
		["--ti-well", theme === "light" ? "#153c380c" : "#00000038"],
		["--ti-glass-rim", theme === "light" ? "#ffffffad" : "#ffffff21"],
		["--ti-glass-edge", theme === "light" ? "#ffffff52" : "#ffffff14"],
		["--ti-glass-warm", theme === "light" ? "#f7c78625" : "#f7c78610"],
		["--ti-glass-cool", theme === "light" ? "#87afff1c" : "#87afff14"],
		...[1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24].map((step) => [`--ti-space-${step}`, `${step * 4}px`]),
	])
}
