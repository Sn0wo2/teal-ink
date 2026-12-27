# Teal Ink

[![CI](https://github.com/Sn0wo2/teal-ink/actions/workflows/ci.yml/badge.svg)](https://github.com/Sn0wo2/teal-ink/actions/workflows/ci.yml) [![CodeQL](https://github.com/Sn0wo2/teal-ink/actions/workflows/codeql.yml/badge.svg)](https://github.com/Sn0wo2/teal-ink/actions/workflows/codeql.yml) [![Deploy showcase](https://github.com/Sn0wo2/teal-ink/actions/workflows/pages.yml/badge.svg)](https://github.com/Sn0wo2/teal-ink/actions/workflows/pages.yml) [![Release](https://github.com/Sn0wo2/teal-ink/actions/workflows/release.yml/badge.svg)](https://github.com/Sn0wo2/teal-ink/actions/workflows/release.yml) [![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/Sn0wo2/teal-ink)

> Teal Ink is a design system for user interfaces. Its guidelines for color, typography, layout and interaction are available as CSS tokens, Vue components and Web Components.

[Design guide](DESIGN.md) · [Try the components](https://teal-ink.me0wo.cc/#components) · [Change the light](https://teal-ink.me0wo.cc/#layout-4) · [Compare motion curves](https://teal-ink.me0wo.cc/#interaction-4)

<img src=".github/assets/showcase-light.png" alt="Teal Ink design guide in light mode" width="49%" /> <img src=".github/assets/showcase-dark.png" alt="Teal Ink design guide in dark mode" width="49%" />

## Installation

| What you need | Install | Entry |
| --- | --- | --- |
| Colors, type, spacing and motion in CSS | `npm install @teal-ink/vue` | `@teal-ink/vue/tokens.css` |
| Vue 3.5 with themed Naive UI components | `npm install @teal-ink/vue` | `@teal-ink/vue` and `@teal-ink/vue/style.css` |
| Custom elements in HTML or another framework | `npm install @teal-ink/elements` | `@teal-ink/elements/register` |

### CSS tokens

With a bundler, import the stylesheet and use the [semantic variables](.agents/skills/teal-ink-design/references/colors.md) on native elements. The stylesheet follows system appearance and reduced motion without loading Vue at runtime.

```css
@import "@teal-ink/vue/tokens.css";

article {
  background: var(--ti-color-surface);
  color: var(--ti-color-text);
  font: var(--ti-font-size-body) / var(--ti-line-height-body) var(--ti-font-sans);
  padding: var(--ti-space-6);
  border-radius: var(--ti-radius-surface);
}
```

### Vue

The components work in Vue templates and TSX. For the TSX example below, start with a Vite Vue project and install the JSX plugin.

```sh
npm install -D @vitejs/plugin-vue-jsx
```

Keep your existing Vue plugin and add `vueJsx()` in `vite.config.ts`.

```ts
import vue from "@vitejs/plugin-vue"
import vueJsx from "@vitejs/plugin-vue-jsx"
import { defineConfig } from "vite"

export default defineConfig({ plugins: [vue(), vueJsx()] })
```

Set `"jsx": "preserve"` and `"jsxImportSource": "vue"` in the app's TypeScript compiler options. Import the component styles once.

```vue
<script lang="tsx">
import { dateEnUS, enUS, TiButton, TiProvider } from "@teal-ink/vue"
import "@teal-ink/vue/style.css"
import { defineComponent, ref } from "vue"

export default defineComponent(() => {
  const archived = ref(false)
  return () => (
    <TiProvider mode="system" locale={enUS} dateLocale={dateEnUS}>
      <p role="status">{archived.value ? "Note archived" : "Note in inbox"}</p>
      <TiButton
        variant={archived.value ? "secondary" : "primary"}
        onClick={() => { archived.value = !archived.value }}
      >
        {archived.value ? "Undo archive" : "Archive note"}
      </TiButton>
    </TiProvider>
  )
})
</script>
```

`TiProvider` starts in light mode and themes its descendants. Pass matching language and date locales. Use `mode="system"` to follow the operating system and `global` to theme the document root. The [Vue entry](packages/teal-ink/src/index.ts) also exports Naive UI, theme utilities and tokens.

### Web Components

For a page built with a bundler, register the elements once. The registration module includes styles.

```html
<script type="module">
  import "@teal-ink/elements/register"
</script>

<ti-provider mode="system" locale="en-US">
  <ti-button variant="primary">Archive note</ti-button>
</ti-provider>
```

Choose `@teal-ink/elements/register-full` when you need `ti-component` to render other Naive UI components. For a page without a bundler, serve `dist/register.global.js` or `dist/register-full.global.js` from the Elements package and load it with a plain script tag.

[Try archive and undo in both libraries](https://teal-ink.me0wo.cc/#start)

## Development

Use Node.js 26 or newer and the pnpm version pinned in [package.json](package.json). Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

The showcase uses port 6006. Edit the [Vue components](packages/teal-ink/src/components), [custom elements](packages/elements/src) or [bilingual examples](examples/showcase/src/examples).

| Command | Result |
| --- | --- |
| `pnpm run check` | Check formatting, lint rules and Vue types |
| `pnpm test` | Build the Vue library and verify example coverage |
| `pnpm run build` | Build the Vue and Elements packages and the showcase in their respective `dist` directories |
| `pnpm run ci` | Run checks, build with example validation and audit dependencies |

## Other formats

Use the [design skill](.agents/skills/teal-ink-design/SKILL.md) for apps, documents, slides and print. The repository also includes themes for [VS Code](vscode), [OpenCode](opencode) and [Codex](codex), plus a [cava configuration](cava).

## License

[Apache-2.0](LICENSE)
