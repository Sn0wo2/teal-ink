# Teal Ink design guide

Teal Ink defines how color, typography, layout and interaction work together across interfaces. The examples use a notes app to show how these principles apply to common tasks such as search, editing and navigation.

[Explore the examples](https://teal-ink.me0wo.cc/) · [Choose a package](README.md#installation) · [Look up a color](.agents/skills/teal-ink-design/references/colors.md)

## Foundations

### Give each layer a job

Use `canvas` for the page, `surface` to group related controls and `raised` for an overlay. A chapter list can sit on a local surface beside an open page. When it becomes a drawer, move it to the raised surface. The selected chapter keeps its mark.

Use the [semantic roles](packages/teal-ink/src/tokens.ts) in both modes. Light pages start on paper and dark pages start on ink. The two themes tune surface contrast independently. Reserve the seven fixed swatches for brand marks and palette samples. Keep reading backgrounds quiet. Use [glass and light](#glass-and-light) to distinguish floating layers and show which control is under the pointer.

| Decision | Use | Check |
| --- | --- | --- |
| What should I read? | `text` for content, `textSecondary` for context | A date can recede. A necessary instruction stays legible. |
| What should I do next? | `accent` with `onAccent` for the primary action, `accentText` for links | Save has the strongest emphasis. Cancel is still easy to find. |
| Where can I type? | `borderStrong` for essential boundaries, `border` for grouping, `borderSubtle` for decoration | An empty input remains recognizable without a placeholder. |
| Where am I? | `selection` with `onSelection` and a check or current marker | Moving the pointer or keyboard leaves the selection intact. |
| What has focus? | `focus` on a visible outline at least 2 px wide | Tab through the page. Sticky headers and clipped containers leave the outline visible. |

Hover lightens the teal fill and pressing darkens it. Sage gives supporting emphasis. Reserve green for success, purple for information, amber for warning and red for error. Include a word, icon or shape that carries the same meaning in grayscale.

Use 16 px circular corners on controls and 24 px on panels. An 8 px inset keeps their arcs concentric. Use a light edge for labeled actions and reserve stronger strokes for empty fields and focus.

### Make the reading order visible

Start with one page title. Use serif headings to introduce sections, sans serif for reading and controls, and monospace for code and token names. Keep captions for supporting details. The [type specimen](https://teal-ink.me0wo.cc/#type) lets you try real text before committing to a size.

Use a 4-unit rhythm. Leave 8 between label and field, 16 between fields and 32 between sections. Use logical units on the target platform. The web tokens use CSS pixels. Let text determine height and wrap long labels before shrinking type.

### Adapt the workspace

Keep destinations within three menu levels. In the guide, search and the current chapter share one floating toolbar on small screens. Open the chapter name to see the outline, change the theme or switch languages. Closing the outline returns focus to the chapter name. Choosing a destination moves focus to the new content.

Search for a [component](https://teal-ink.me0wo.cc/#components) to open its example directly. Search for [glass](https://teal-ink.me0wo.cc/#layout-4) to reach the lighting controls, or [springs](https://teal-ink.me0wo.cc/#interaction-4) to open the curve comparison. Keep preview, source and properties together so changing views preserves the selected component. Escape closes search and returns focus. Back follows the reader's previous selection.

Use 8 px between a label and its field, 16 px within an action group, 24 px between related examples and 48 px between independent topics. Reduce panel padding before reducing the touch target. Give one group a single surface. Inside it, align labels and values and use spacing before adding a dividing line.

| When space changes | Keep | Change |
| --- | --- | --- |
| The outline competes with the reading column | Active chapter and reading position | Move the outline into a drawer. Restore focus to its trigger on dismissal. |
| A toolbar no longer fits | Primary action, selection count and keyboard order | Wrap related actions together. Give any overflow control a name. |
| Comparing two edits on a small screen | Both versions, author and time | Stack corresponding passages and repeat the source label. |

[Resize the reading example](https://teal-ink.me0wo.cc/#layout) while a chapter is open. The simulator changes layout at 600 px of available width. Choose a threshold for your own content by testing the longest labels and enlarged text.

## Motion

### Follow the bookmark

Move a bookmark from *Rain* to *Tide*. The ribbon travels across the gutter while the chapter titles stay still. If the reader changes direction halfway, the ribbon turns from where it is. The empty margin gives the tip room to rebound.

Archive the notebook. The pages, fold and ribbon draw together toward the stack. Retrieve it and the same chapter opens. The reader can verify the result even in a still image. Use this distinction throughout Teal Ink. Move one mark when selection changes. Move the object with its marks when its location changes.

The theme switch uses the same idea in a smaller space. A short ink stroke widens under pressure, then contracts under the selected symbol. Its carrier stops precisely so the stroke never points to the neighboring option.

### Timing by intent

A save action changes state immediately. The button settles, a message appears, and the caret stays in the editor. Never delay a command, keyboard focus or a live announcement until an animation ends.

| Interaction | Timing | Curve | Component behavior |
| --- | --- | --- | --- |
| Focus, direct manipulation | 0 ms | None | Update the ring or dragged object with input. |
| Determinate progress | Data driven | `linear` | Keep the display tied to measured work. |
| Hover, selection, entry | 160 ms | `--ti-motion-easing` · ease-out | Let a notice fade in over the last 4 px. |
| Exit | 160 ms | `--ti-motion-exit` · cubic-bezier(0.4, 0, 1, 1) | Retrace the entry path and accelerate away. |
| Move between visible anchors | 160 ms | `--ti-motion-move` · cubic-bezier(0.4, 0, 0.2, 1) | Ease out of one position and into the next. |
| Theme reveal | 360 ms | ease-out | Expand from the trigger and skip the old reveal if interrupted. |

Use `--ti-motion-duration` for state feedback and `--ti-motion-theme-duration` for the page reveal. The shared theme supplies entry, exit and movement curves to Naive UI. Composite widgets retain their own coordinated timings. Keep transformations local and avoid animating backdrop filters or large shadows.

### Springs

For a release from rest, set mass to 1 and stiffness to 400. Damping controls overshoot. The damping ratio is `c / (2√(km))`. Raising stiffness at a fixed ratio shortens the response. Increase damping proportionally to the square root of stiffness to preserve the shape.

| Preset | Damping | Ratio | Use |
| --- | --- | --- | --- |
| `--ti-motion-settle` | 40 | 1 | Align a theme indicator without crossing the destination. |
| `--ti-motion-bounce` | 30 | 0.75 | Allow a released object about 2.8% overshoot at 240 ms. Leave room for that travel. |

Both presets use CSS `linear()` samples every 20 ms and land exactly at 360 ms (`--ti-motion-spring-duration`). Fall back to ease-out where sampled easing is unavailable. For a moving drag release, use the current velocity in a physics solver. The fixed samples assume zero initial velocity. Keep rebound away from text, errors, focus and repeated typing.

With `prefers-reduced-motion: reduce`, show the destination immediately. Preserve status text, selection and controls. Compare the six curves in the [interaction guide](https://teal-ink.me0wo.cc/#interaction).

## Glass and light

Lay a save receipt over two overlapping notebook covers. A reader should still see which notebook lies on top, yet the binding line should soften beneath the receipt. Reverse the light. The bright edge changes sides while the words and their meaning stay fixed. This is the test for a useful translucent surface.

Give a fixed navigation bar a glimpse of the page scrolling behind it. Search needs a denser tint because readers scan several lines. Raised cards, transient messages and the notebook drawer sit between these two. Keep editing fields, long passages, code and blocking dialogs opaque.

| Surface | Fill | Light |
| --- | --- | --- |
| Sticky navigation | 78% | A broad highlight tracks the mouse across the bar. |
| Raised card, drawer or receipt | 84% | A directional edge holds the layer above the workspace. |
| Search and compact chapter sheet | 90% | Light moves to the result under the pointer. Keyboard focus keeps its own ring. |
| Dropdown and selection menus | 94% | Keep adjacent options legible over a busy page. |
| Button or menu item | Original control fill | A local highlight follows the pointer without moving the target. |

Use one blurred layer at a time. The 20 px backdrop blur softens detail and 145% saturation keeps the hue of the cover visible. Use a narrow highlight on the upper edge and a soft shadow below. A search field sits slightly deeper in the bar. Its surrounding tint comes from `--ti-well`. The active theme symbol catches the light with `--ti-glass-rim`.

The upper highlight fades within 8 px and the lower tint within 6 px. A soft teal reflection follows the pointer along the nearest edge. Lists and their rows keep the reflection on the left. A glass panel keeps its own reflection while the pointer moves over a control inside it.

### Color and optics

| Effect | What changes | What stays stable |
| --- | --- | --- |
| Scattering | The blurred backdrop carries the hue of the object below. Compare teal, amber, sky and lilac covers in the layout guide. | Keep text and icons on the foreground plane. |
| Refraction cue | A warm facing edge and a cool far edge suggest the thickness of the glass. Reverse both when the light moves to the other side. | Preserve the geometry of the underlying interface. This is a visual approximation. |
| Diffuse reflection | Let a single soft highlight travel with the pointer. Its feathered edges should disappear into the surface without rings. | Keep error, success and selection colors recognizable. |

Use teal for the usual reflection. Amber warms paper, sky blue cools the shaded side and lilac reveals how adjacent colors blend. These hues belong to the illustrated covers and the light. Never assign status from an optical tint.

- Add `.ti-glass` to a floating surface or `.ti-light` to an interactive target inside a provider. Raised Teal Ink cards already use glass. Leave color samples untouched so the swatch still represents its value.
- Test the composite over black, white and a high-contrast image in both themes. Require 4.5:1 for normal text and 3:1 for essential boundaries. Increase tint or restore an opaque fill if any sample fails.
- Use a solid fill for reduced transparency, increased contrast, forced colors, print or missing filter support. Reduced motion keeps the static material. Touch input never needs to trigger a hover to expose an action.

## Patterns

### Choose the smallest interruption that works

| Situation | Response | Focus and recovery |
| --- | --- | --- |
| A draft was saved | Update an existing `role="status"` region. A short message can supplement it. | Keep the caret and selection in the editor. |
| A field needs correction | Keep the label visible. Associate the specific correction with the field using `aria-describedby`. | Keep the input. Focus the first invalid field after submission. |
| An upload is pending | Show progress near the file. Use a percentage only when the total is known. | Prevent duplicate submission. Keep unrelated work available. |
| A note was archived | Change the status from “Note in inbox” to “Note archived”. Replace Archive with Undo archive on the same control. | Keep focus there. Undo restores the previous position and action. Keep the recovery action available. |
| Deletion is permanent | Name the item and consequence. Offer Cancel and an explicit Delete action. | Focus Cancel first. Escape cancels. After deletion focus the next item or the empty-state action. |

Try [editing and recovery](https://teal-ink.me0wo.cc/#interaction) and compare the [Vue and HTML implementations](https://teal-ink.me0wo.cc/#start). To test a failure, submit an empty required field, correct it and retry. Check that only the successful attempt announces completion.

### Choose a component by intent

| Intent | Decision | Try it |
| --- | --- | --- |
| Change location | Use a menu for independent destinations and tabs for views of one item. A direct link needs a route to its parent. | [Navigation and return](https://teal-ink.me0wo.cc/#navigation) |
| Find a note | Use an input for a phrase and a select for a known set of categories. Keep the query when removing a filter. | [Search and filters](https://teal-ink.me0wo.cc/#search) |
| Act on several notes | Use checkboxes for independent choices and radio buttons for a single choice. Show how many selected items are hidden. | [Selection and bulk actions](https://teal-ink.me0wo.cc/#selection) |
| Report an outcome | Keep a field error beside its remedy. Reserve a dialog for a decision that must precede the action. | [Feedback and confirmation](https://teal-ink.me0wo.cc/#feedback) |
| Recover from lost connectivity | Distinguish a local save from a completed sync. Preserve both conflicting versions until the writer chooses. | [Offline work and conflicts](https://teal-ink.me0wo.cc/#sync) |

### Write the next step

Name the object and explain what changed. “Cover exceeds 5 MB. Choose another image” tells the editor what to fix. “Upload failed” leaves the cause and next step unclear. Separate an empty collection from a successful search with no matches and a request that never returned.

Use complete translatable messages. Format dates and numbers for the active locale and isolate mixed-direction values. Test a long translated label beside a short one in the [localization examples](https://teal-ink.me0wo.cc/#content).

## Review a complete task

These are Teal Ink acceptance criteria. Test the actual surfaces, controls and text in the delivered medium.

- **Vision.** In both modes check 4.5:1 for body text and 3:1 for large text, focus and essential boundaries. Composite translucent colors over the real background. At 200% text size, verify that labels, errors and actions remain available.
- **Keyboard.** Follow reading order. Use Enter and Space for buttons and Escape to dismiss temporary layers without committing. Only modal layers contain focus. Restore focus to the opener or a logical successor.
- **Touch.** Give controls at least 44 × 44 logical units of nonoverlapping target area including padding. Offer a single-pointer alternative to dragging.
- **Motion.** Show focus immediately. With reduced motion, skip transitions and keep the final state and feedback visible.
- **Continuity.** Resize during editing, leave through a filtered result and go back. Check the draft, selection, query, scroll position and focus. Repeat with a failed save.

The [accessibility examples](https://teal-ink.me0wo.cc/#accessibility) cover contrast, enlarged text, keyboard interaction and status announcements. For a document, slide or print layout, inspect the final output at its reading size and check that structure and meaning survive grayscale reproduction.

## Design references

- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) group foundations, patterns and components. See [Motion](https://developer.apple.com/design/human-interface-guidelines/motion) for optional, gesture-consistent feedback. Follow [Layout](https://developer.apple.com/design/human-interface-guidelines/layout) for content hierarchy and adaptation.
- [HarmonyOS Design](https://developer.huawei.com/consumer/en/design/) provides a starting point for planning across devices and usage scenarios.
- [Fluent 2 layout](https://fluent2.microsoft.design/layout/) and [accessibility](https://fluent2.microsoft.design/accessibility/) cover reflow, focus and input. See [content design](https://fluent2.microsoft.design/content-design/) for action labels and feedback.
