# Web integration

[Installation](https://github.com/Sn0wo2/teal-ink#installation) · [Vue and HTML](https://teal-ink.me0wo.cc/#start) · [Components](https://teal-ink.me0wo.cc/#components)

Prefer installed package tokens over the portable snapshot.

- **CSS** · Import `@teal-ink/vue/tokens.css` for system appearance and reduced motion without Vue at runtime. For a standalone copy, use [tokens.css](../assets/tokens.css) and set `data-ti-theme="light"` or `"dark"` on the theme root. Follow `prefers-color-scheme` while in system mode. Both provide variables for your own styles.
- **Vue** · Import `@teal-ink/vue/style.css` once. Wrap the app in `TiProvider` with matching `locale` and `date-locale`. It defaults to light and themes descendants. Use `mode="system"` to follow the OS and `global` to theme the document root. Otherwise keep token-dependent overlays inside the provider. `useMessage` and `useDialog` need no extra providers.
- **Custom elements** · Import `@teal-ink/elements/register` once and wrap `ti-*` controls in `ti-provider`. Styles are included. Choose `register-full` for `ti-component` and other Naive UI components. Without a bundler load the corresponding `dist/register.global.js` or `dist/register-full.global.js`.

Inside a provider use `.ti-glass` for floating surfaces and `.ti-light` for custom targets. Raised Teal Ink cards already have glass. Check [lighting and fallbacks](effects.md).
