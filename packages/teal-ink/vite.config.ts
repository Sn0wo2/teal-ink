import { fileURLToPath } from "node:url"
import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vite"
import { createCssVariables } from "./src/tokens.ts"

const externalModule = /^(vue|naive-ui)(\/|$)/

export default defineConfig({
  plugins: [
    vue(),
    {
      name: "teal-ink-tokens",
      generateBundle() {
        const light = createCssVariables("light")
        const dark = createCssVariables("dark")
        const source = [
          ":root {",
          "  color-scheme: light;",
          ...Object.entries(light).map(([name, value]) => `  ${name}: ${value};`),
          "}",
          "@media (prefers-color-scheme: dark) {",
          "  :root {",
          "    color-scheme: dark;",
          ...Object.entries(dark)
            .filter(([name, value]) => light[name as keyof typeof light] !== value)
            .map(([name, value]) => `    ${name}: ${value};`),
          "  }",
          "}",
          "@media (prefers-reduced-motion: reduce) {",
          "  :root {",
          "    --ti-motion-duration: 0ms;",
          "    --ti-motion-theme-duration: 0ms;",
          "  }",
          "}",
          "",
        ].join("\n")
        this.emitFile({ type: "asset", fileName: "tokens.css", source })
      },
    },
  ],
  build: {
    lib: {
      entry: {
        index: fileURLToPath(new URL("./src/index.ts", import.meta.url)),
        tokens: fileURLToPath(new URL("./src/tokens.ts", import.meta.url)),
      },
      formats: ["es"],
      fileName: (_, name) => `${name}.js`,
      cssFileName: "style",
    },
    rollupOptions: {
      external: (id) => externalModule.test(id),
    },
  },
})
