## Teal Ink Design

The fixed palette holds seven colors, unchanged across light and dark modes: warm lights paper `#faf9f5`, ivory `#f5f4ed`, and sand `#e8e6dc`; warm blacks ink `#141413` and charcoal `#292929`; and the theme colors teal `#39c5bb` and sage green `#8a9a78`. Fixed colors are reserved for brand marks and palette samples; interfaces color by semantic role.

Interface colors divide by semantic role, with separate values for light and dark modes:

- Three surface levels: page base, local surface, and raised surface (overlays and the like)
- Two text levels: primary content and secondary information
- Accent: primary actions, plus hover (lighter) and pressed (darker); accent text uses a deeper teal; text on teal uses ink black
- Three border weights: regular, strong (for control borders that need recognition), and subtle (decorative separators)
- Selection and focus: both use the teal family; hover never substitutes for selection
- Four state colors: success green, info purple, warning amber, and error red; low saturation, darker in light mode, lighter in dark mode

Color discipline:

- Light mode keeps a paper feel: paper as the page base, ivory as the local surface; dark mode keeps a warm black: ink as the page base, charcoal as the surface. Adjacent surfaces separate through subtle lightness differences, never mechanical inversion
- Keep large areas neutral. Teal appears only on primary actions and sparing accents; sage provides support. Theme colors never substitute for text roles
- When adding state colors, give the same meaning separate values in light and dark modes, each calibrated against its actual background
- Keep interface bases clean: no decorative gradients, grid backgrounds, noise, blur, or glow

## Interaction and accessibility

These rules apply to every implementation, including native apps and documents with interactive controls. The measurements below are Teal Ink acceptance criteria, not a claim that the reference systems use identical values.

| Design reference | Teal Ink decision | Acceptance check |
| --- | --- | --- |
| [HarmonyOS Design — multi-device guidance](https://developer.huawei.com/consumer/cn/design/) | Preserve the task across changes in available space, not the arrangement of controls. | Collapse a two-pane outline into a drawer when the reading column no longer fits. Resize while editing: retain draft, selection and reading position. Closing the drawer returns focus to its trigger. |
| [Apple HIG — Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) | Never rely on color, sound, hover or animation alone. | In grayscale, a checked item still has a mark and an invalid field still has an associated explanation. With reduced motion, skip transitions without suppressing feedback. |
| [Fluent 2 — Accessibility](https://fluent2.microsoft.design/accessibility) | Check each foreground against its actual surface and support text enlargement. | In both modes require 4.5:1 for body text, 3:1 for large text, focus and essential control boundaries. At 200% text size wrap actions and labels without clipping or losing operations. |

### Space and input

Use a 4-unit rhythm: 8 between label and field, 16 between fields, 32 between sections. Use logical units appropriate to the platform (CSS px on the web). Let content determine height. Give touch targets at least 44 × 44 units, including padding, without overlapping adjacent targets. Provide a single-pointer alternative to dragging.

Follow reading order for keyboard navigation. Every action needs an accessible name matching its visible label. Keep a visible focus outline at least 2 units wide, clear of sticky content. Enter and Space activate buttons; Escape dismisses temporary layers without committing. Only modal layers contain focus. Restore focus to the opener, or to the next logical item if it disappeared.

### Task patterns

- **Edit and save:** Keep a persistent label. Show one primary action per decision. During submission announce progress and prevent duplicate commits. On failure retain input, focus the first invalid field and associate a specific correction with it. On success announce completion without taking focus.
- **Archive and undo:** Commit reversible changes immediately. Change the status from “Note in inbox” to “Note archived” and replace the primary action with a neutral “Undo archive” on the same focused control. Announce status politely; do not time out the only recovery action. Undo restores the previous location and action. Compare [both working implementations](https://teal-ink.me0wo.cc/#start).
- **Permanent deletion:** Name the affected item and irreversible consequence before committing. Focus Cancel first, label the destructive action explicitly and make Escape cancel. After deletion move focus to the next item or the empty-state action.
