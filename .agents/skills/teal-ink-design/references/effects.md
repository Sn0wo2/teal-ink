# Motion and glass

## [Motion](https://github.com/Sn0wo2/teal-ink/blob/main/DESIGN.md#motion)

Move the mark for selection and the whole object with its marks for relocation. Redirect interrupted motion from the current position. Keep commands, announcements, focus and direct manipulation immediate. Tie determinate progress linearly to measured work.

Use [motion tokens](../assets/tokens.css) for 160 ms feedback. Enter, hover and select with ease-out, exit along the reverse path with `exit`, and travel between anchors with `move`. Reveal themes from the trigger over 360 ms ease-out. Cancel an interrupted reveal.

[Springs](https://teal-ink.me0wo.cc/#interaction-4) start at rest and finish at 360 ms. Use `settle` for precise indicators and `bounce` only with room for 2.8% overshoot away from text, errors, focus and typing. Both use mass 1 and stiffness 400, with damping 40 and 30 respectively. Fall back to ease-out. For moving releases use current velocity. Reduced motion skips transitions and tracking while retaining the final state and feedback.

## [Glass and light](https://github.com/Sn0wo2/teal-ink/blob/main/DESIGN.md#glass-and-light)

Use one static 20 px backdrop blur at 145% saturation. Tint sticky navigation 78%, raised cards, drawers and notices 84%, search and compact chapter sheets 90%, menus 94%. Keep fields, long text, code and blocking dialogs opaque.

[Lighting](https://teal-ink.me0wo.cc/#layout-4) fades along the upper 8 px and lower 6 px with a soft shadow below. Reverse warm and cool edges with the light. Keep text and geometry fixed. Reflect soft teal at the nearest mouse edge, on the left for rows. Preserve panel light over nested controls and keep their original fills. Leave swatches untouched. Never encode status in light or require hover for touch.

Test both themes over black, white and a high-contrast image. Increase tint or use solid fills if contrast fails. Use solid fills for reduced transparency, increased contrast, forced colors, print or missing filter support. Reduced motion alone retains static glass.
