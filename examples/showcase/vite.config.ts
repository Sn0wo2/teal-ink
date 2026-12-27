import { globSync, readFileSync } from "node:fs"

import vue from "@vitejs/plugin-vue"
import vueJsx from "@vitejs/plugin-vue-jsx"
import { defineConfig } from "vite"

import { api } from "./scripts/check-examples.ts"

const characters = new Set<number>()
export default defineConfig({
	base: "./",
	plugins: [
		{
			name: "teal-ink-api",
			resolveId(id) {
				if (id === "virtual:component-api") return "\0" + id
				return null
			},
			load: {
				filter: { id: /^\0virtual:component-api$/ },
				handler() {
					return "export default " + JSON.stringify(api)
				},
			},
		},

		vue(),
		vueJsx({ isCustomElement: (tag) => tag === "slot" || tag.startsWith("ti-") }),
		{
			name: "showcase-fonts",
			apply: "build",
			enforce: "pre",
			buildStart() {
				for (const path of globSync(["src/**/*.{ts,vue}", "public/i18n/*.json"])) {
					this.addWatchFile(path)
					for (const char of readFileSync(path, "utf8")) characters.add(char.codePointAt(0) ?? 0)
				}
			},
			transform: {
				filter: { id: /[.]css$/ },
				handler(code, id) {
					if (id.endsWith("/katex/dist/katex.min.css"))
						return code.replace(/,url\([^)]*\.(?:woff|ttf)\) format\("[^"]+"\)/g, "")
					if (!id.includes("/@fontsource-variable/") || !id.endsWith(".css")) return
					return code.replace(/@font-face\s*\{[^}]+\}/g, (face) => {
						if (!face.includes("unicode-range")) return face
						for (const [, start, end = start] of face.matchAll(/U\+([\da-f]+)(?:-([\da-f]+))?/gi)) {
							const last = Number.parseInt(end ?? "", 16)
							for (let i = Number.parseInt(start ?? "", 16); i <= last; i++)
								if (characters.has(i)) return face
						}
						return ""
					})
				},
			},
		},
	],
	define: { __VUE_I18N_LEGACY_API__: false, __INTLIFY_PROD_DEVTOOLS__: false },
	resolve: {
		conditions: ["teal-ink-source", "module", "browser", "development|production"],
		dedupe: ["vue"],
	},
	optimizeDeps: { exclude: ["@teal-ink/vue", "@teal-ink/elements"] },
})
