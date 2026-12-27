---
name: teal-ink-design
description: >-
  Apply or review Teal Ink (青墨) across media, including apps, editor themes, documents, slides, and print.
  Use when Teal Ink is requested or already in use.
license: Apache-2.0
---

# Teal Ink (青墨)

Identify the medium, the first thing the reader needs to understand and the action they can take. For a review, trace one complete task and report the failing state, its effect and the smallest correction. For a new design, carry the same task through narrow layouts and both themes where applicable.

## Assign roles

- Reserve the seven fixed swatches for marks and samples. Assign color by role: warm neutrals dominate, teal marks the primary action or a focal accent, and sage supports. Use ink on teal fills and neutral primary/secondary text for reading
- Anchor light work in warm paper and dark work in warm ink. Separate base, local, and raised layers with small lightness shifts or restrained edges. Calibrate each mode separately. Keep reading surfaces opaque. Use a single 20 px blur with 145% saturation. Tint sticky navigation at 78%, raised surfaces at 84%, search and compact chapter sheets at 90%, and menus at 94%. Keep light on the upper edge and a soft shadow below. Let a local teal reflection follow the mouse over controls. Keep keyboard focus explicit and turn off tracking for reduced motion. Restore solid fills for reduced transparency or high contrast
- Use 160 ms ease-out for control feedback. Settle precise indicators with critical damping over 360 ms. Keep focus immediate and skip transitions for reduced motion
- Build hierarchy with type and spacing: group related content closely, use sans for reading, serif for display, and mono for code where useful
- Where applicable, use muted green for success, purple for info, amber for warning, and red for error. Keep meanings consistent and pair color with text or shape. In interactive work, keep teal-family selection and focus distinct from hover; lighten accent on hover, darken on press

Use [exact color values](references/colors.md) when specifying colors. Read [web integration](references/integration.md) only for browser work.

## Verify the result

- Check 4.5:1 for body text and 3:1 for large text, keyboard focus and essential boundaries against the actual background. Check grayscale for meaning that depends on color.
- For interactive work, resize during editing and verify the draft and selection survive. Test keyboard order, visible focus, Escape and focus restoration. Keep touch targets at least 44 × 44 logical units and offer an alternative to dragging.
- For slides, documents and print, inspect the exported result at the intended reading size. Check line breaks, page boundaries and captions. When rendering or device testing is unavailable, identify what still needs inspection.
