# Interaction and recovery

[Patterns](https://github.com/Sn0wo2/teal-ink/blob/main/DESIGN.md#patterns) · [Task review](https://github.com/Sn0wo2/teal-ink/blob/main/DESIGN.md#review-a-complete-task) · [Accessibility](https://teal-ink.me0wo.cc/#accessibility)

- [Navigation](https://teal-ink.me0wo.cc/#navigation) · Use menus up to three levels for destinations and tabs for views of one item. Give deep links a path to the parent. Focus new content on navigation.
- [Search](https://teal-ink.me0wo.cc/#search) · Type phrases, select known categories and retain the query when clearing filters. Distinguish loading, empty collections, no matches and failed requests.
- [Selection](https://teal-ink.me0wo.cc/#selection) · Use checkboxes for independent choices and radios for one choice. Count hidden selections. Keep a visible current marker as focus moves.
- [Feedback](https://teal-ink.me0wo.cc/#feedback) · Announce successful saves in an existing `role="status"` without moving the caret. Keep input and labels, link corrections with `aria-describedby` and focus the first invalid field after submission. Show progress nearby, percentages only for known totals. Block duplicate submissions while unrelated work stays available.
- [Recovery](https://teal-ink.me0wo.cc/#interaction) · Replace Archive with persistent Undo on the same focused control. Restore the original position on undo. For permanent deletion name the item and consequence, focus Cancel first and offer explicit Delete. After deletion focus the next item or empty-state action.
- [Offline work](https://teal-ink.me0wo.cc/#sync) · Distinguish local save from sync. Preserve both conflicting versions until the user chooses.
- [Content](https://teal-ink.me0wo.cc/#content) · Name the object, change and next step. Translate whole messages, localize dates and numbers and isolate mixed-direction values.

Tab in reading order. Activate buttons with Enter or Space. Only modals contain focus. Escape dismisses without committing and returns focus to the opener or a logical successor.

Resize mid-edit, follow a filtered result and go back. Verify draft, selection, query, scroll and focus. Fail a save, correct it and retry. Only success announces completion.
