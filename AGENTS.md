# Teal Ink

Follow [the design guide](DESIGN.md) for visual and interaction work. Its [task review](DESIGN.md#review-a-complete-task) defines Teal Ink acceptance criteria across media. `CLAUDE.md` imports this file.

## Project boundaries

- Author UI in `.vue` files with `<script lang="tsx">` and Stylus for component styles. Keep tokens, themes and element registration usable through their existing package exports.
- Edit `packages/teal-ink/src/tokens.ts` for shared values. Keep the seven brand swatches fixed and use semantic roles in interfaces. Check both modes against the actual background. The library build generates `style.css` and `tokens.css`. The portable skill has its own [theme selectors](.agents/skills/teal-ink-design/references/integration.md).
- Keep the showcase's English and Simplified Chinese keys aligned. Preserve section IDs used by shared links. Each exported component belongs to one `*.example.vue` or a family in `examples/showcase/src/examples/families.ts`.
- The standard Elements entry registers the Teal Ink controls. Keep the full component registry behind the full entry. Both global scripts must work without a bundler.

## Verification from the repository root

Use the Node version in `package.json` and the pinned pnpm. `pnpm dev` builds the Vue package before starting the showcase. Rebuild with `pnpm run build:lib` after changing generated CSS or the runtime props used for the API tables.

`pnpm run check` runs Vite+ and Vue type checking. `pnpm test` checks component coverage. `pnpm run ci` also builds both packages and the showcase and audits dependencies.

For interaction changes, exercise the relevant task by keyboard in both themes and at narrow width. For changes to custom elements, check the global builds in plain HTML, including form submission and reset when affected.
