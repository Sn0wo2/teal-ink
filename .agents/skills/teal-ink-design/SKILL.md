---
name: teal-ink-design
description: >-
  Apply or review Teal Ink (青墨) across media, including apps, editor themes, documents, slides, and print.
  Use when Teal Ink is requested or already in use.
license: Apache-2.0
---

# Teal Ink (青墨)

Start with the medium, reading order and primary task. Follow the [design guide](https://github.com/Sn0wo2/teal-ink/blob/main/DESIGN.md) and use the relevant references below.

- [Colors](references/colors.md) · Reserve fixed swatches for marks and samples. Build on warm paper or ink. Use teal for the primary action, sage for support and neutral text for reading. Pair status colors with words or shapes.
- [Layout and imagery](references/layout.md) · Group with space. Use serif headings, sans for reading and controls, mono for code. Preserve the subject and reading order across sizes.
- [Interaction and recovery](references/patterns.md) · Keep selection distinct from hover and focus. Preserve work through reflow, navigation and failure.
- [Motion and glass](references/effects.md) · Show results immediately. Keep reading and editing opaque. Use light to reveal floating layers and pointer targets.
- [Web integration](references/integration.md) · Choose CSS, Vue or custom elements for browser work.

## Review one complete task

Check applicable modes on real backgrounds. Require 4.5:1 for body text and 3:1 for large text, focus and essential boundaries. Verify meaning in grayscale.

For interfaces, test narrow layouts, 200% text, keyboard dismissal and focus return, reduced motion and recovery after a failed save. Keep touch targets at least 44 × 44 logical units and offer a single-pointer alternative to dragging.

For documents, slides and print, inspect the export at reading size for line breaks, page boundaries and captions.

For reviews, report each failing state, its effect and the smallest correction. Flag any checks you could not run.
