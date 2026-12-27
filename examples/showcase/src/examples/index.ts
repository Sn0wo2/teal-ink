import { type DefineComponent, defineAsyncComponent } from "vue"

import { loading } from "../components/AsyncPlaceholder.vue"
import { exampleName } from "../utils/example-name"
import { families } from "./families"

export const groups = ["teal", "theme", "inputs", "display", "feedback", "navigation", "layout"] as const

const components = import.meta.glob<DefineComponent>("./*/*.example.vue", { import: "default" })
const sources = import.meta.glob<string>("./*/*.example.vue", { import: "default", query: "?raw" })

export const examples = Object.entries(components)
	.map(([path, load]) => {
		const group = groups.find((name) => path.startsWith(`./${name}/`))
		const source = sources[path]
		if (!group || source === undefined) throw new Error(`Unexpected example path: ${path}`)
		const name = exampleName(path)
		return {
			name,
			group,
			component: defineAsyncComponent({
				loader: load,
				...loading,
			}),
			source,
			members: families[name] ?? [],
		}
	})
	.sort((a, b) => a.name.localeCompare(b.name))
