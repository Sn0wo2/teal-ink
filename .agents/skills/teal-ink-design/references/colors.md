# Teal Ink colors

[Palette](https://teal-ink.me0wo.cc/#colors) · [Role definitions](https://github.com/Sn0wo2/teal-ink/blob/main/packages/teal-ink/src/tokens.ts) · [Layer decisions](https://github.com/Sn0wo2/teal-ink/blob/main/DESIGN.md#give-each-layer-a-job)

Use `canvas` for the page, `surface` for groups and `raised` for overlays. Tune each mode independently. Keep instructions legible. Use `borderStrong` for empty fields, `border` for grouping and `borderSubtle` for decoration.

Pair teal fills with `onAccent`, lighten on hover and darken on press. Use `accentText` for links. Pair `selection` with `onSelection` and a visible marker. Keep the focus outline at least 2 px wide and clear of clipping and sticky bars.

Fixed swatches: paper `#faf9f5`, ivory `#f5f4ed`, sand `#e8e6dc`, ink `#141413`, charcoal `#292929`, teal `#39c5bb`, sage `#8a9a78`

Role values are sRGB and match `themes`. Variables match [tokens.css](../assets/tokens.css). Eight-digit values are `#RRGGBBAA`; convert or composite them for the target medium

| Role | Variable | Light | Dark |
| --- | --- | --- | --- |
| Page base | `--ti-color-canvas` | `#faf9f5` | `#141413` |
| Local surface | `--ti-color-surface` | `#f5f4ed` | `#242422` |
| Raised surface | `--ti-color-raised` | `#faf9f5` | `#292929` |
| Primary text | `--ti-color-text` | `#141413` | `#faf9f5` |
| Secondary text | `--ti-color-text-secondary` | `#575853` | `#c3c1b9` |
| Accent fill | `--ti-color-accent` | `#39c5bb` | `#39c5bb` |
| Accent hover | `--ti-color-accent-hover` | `#60cfc7` | `#60cfc7` |
| Accent pressed | `--ti-color-accent-pressed` | `#30a79f` | `#30a79f` |
| Accent text | `--ti-color-accent-text` | `#18756f` | `#39c5bb` |
| Text on accent | `--ti-color-on-accent` | `#141413` | `#141413` |
| Supporting accent | `--ti-color-support` | `#8a9a78` | `#8a9a78` |
| Regular border | `--ti-color-border` | `#dedcd2` | `#3f3f39` |
| Strong border for control boundaries | `--ti-color-border-strong` | `#898980` | `#818078` |
| Subtle separator | `--ti-color-border-subtle` | `#dedcd28c` | `#faf9f51a` |
| Selection | `--ti-color-selection` | `#e0f2ee` | `#1d3835` |
| Text on selection | `--ti-color-on-selection` | `#141413` | `#faf9f5` |
| Focus | `--ti-color-focus` | `#18756f` | `#39c5bb` |
| Success | `--ti-color-success` | `#265b19` | `#7ab948` |
| Info | `--ti-color-info` | `#74556f` | `#c2a0c2` |
| Warning | `--ti-color-warning` | `#5a4815` | `#d1a041` |
| Error | `--ti-color-error` | `#7f2c28` | `#ee8884` |
