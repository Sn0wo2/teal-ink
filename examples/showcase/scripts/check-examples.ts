import { globSync } from "node:fs"
import { fileURLToPath } from "node:url"

import * as library from "@teal-ink/vue"

import { families } from "../src/examples/families.ts"
import { exampleName } from "../src/utils/example-name.ts"

const componentName = /^(N[A-Z]|NxButton|Ti[A-Z])/
const entries = Object.entries(library).filter(
	([name, value]) =>
		componentName.test(name) &&
		(typeof value === "function" ||
			(typeof value === "object" && value !== null && ("setup" in value || "render" in value))),
)

const components = entries.map(([name]) => name)
const examples = globSync("*/*.example.vue", {
	cwd: fileURLToPath(new URL("../src/examples/", import.meta.url)),
}).map(exampleName)
const covered = [...examples, ...examples.flatMap((name) => families[name] ?? [])]
const problems = [
	...components.filter((name) => !covered.includes(name)).map((name) => `${name} has no example`),
	...covered.filter((name) => !components.includes(name)).map((name) => `${name} is not an exported component`),
	...covered
		.filter((name, index) => covered.indexOf(name) !== index)
		.map((name) => `${name} is covered by more than one example`),
	...Object.keys(families)
		.filter((name) => !examples.includes(name))
		.map((name) => `families.${name} has no ${name}.example.vue`),
]
if (problems.length) throw new Error(`Example coverage is broken:\n${problems.join("\n")}`)
console.log(`${examples.length} examples cover all ${components.length} exported components`)

const internalProp = /^(private|internal|builtinTheme)/

export const api: typeof import("virtual:component-api").default = {}
for (const [name, value] of entries) {
	const component = value as {
		props?: Record<string, unknown>
		emits?: string[] | Record<string, unknown>
	}
	const events = Array.isArray(component.emits) ? component.emits : Object.keys(component.emits ?? {})
	api[name] = [
		...Object.entries(component.props ?? {})
			.filter(([prop]) => !internalProp.test(prop))
			.map(([name, definition]) => {
				const prop: { type?: unknown; default?: unknown } =
					typeof definition === "object" && definition !== null && !Array.isArray(definition)
						? definition
						: { type: definition }
				const types = [
					...new Set(
						[prop.type]
							.flat()
							.map((type) => (typeof type === "function" ? type.name.toLowerCase() : "any")),
					),
				]
				let value = types.includes("boolean") ? "false" : "—"
				if ("default" in prop)
					value = typeof prop.default === "function" ? "() => …" : String(JSON.stringify(prop.default))
				return { name, type: types.join(" | "), value }
			}),
		...events.map((event) => ({
			name: "on" + event.charAt(0).toUpperCase() + event.slice(1),
			type: "function",
			value: "—",
		})),
	]
}
