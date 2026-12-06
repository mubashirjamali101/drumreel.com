# UX/UI Sanity Checks

Mubashir, 2026-11-26 (fifth version, replaces the earlier four from the same day). Every UI brief (coordinator, sub-agents, workers, testers, reviewers) includes this file in its starting prompt. Applies together with [notes/ui-standard-2026-11-20.md](ui-standard-2026-11-20.md) and the UX rules in AGENTS.md. Our UI system is the shared components in `packages/ui` and the design tokens they use.

Our users come from Gmail and Google Workspace (Gmail, Google Chat, Calendar, Drive). Make the interface feel as familiar and polished as those products: the same calm density, clear lists, predictable placement of search, filters, row actions and compose, and the same speed. When a common pattern exists in Gmail or Google Chat (list and reading pane, hover row actions, chips for filters, snackbar with Undo, compose in a side panel), prefer it over inventing a new one.

Use these rules when designing, building, or reviewing an interface. Apply sections 1 to 5 to every changed screen. Apply the remaining sections where relevant. Run the release checks once across the complete flow. Give every agent working on the interface the same rules.

## 1. Define the Task and the Full Flow

- Write one sentence before choosing a layout. "[User] needs [information] to [take action]. They are done when [visible result]."
- Identify the real entry point, the main decision, the primary action, and where the user expects to find the result afterward.
- Define what Save, Back, Cancel, and Close each do. On return, restore the relevant record, selection, filters, scroll position, and unfinished work.
- Design with realistic content from the start. Include an ordinary record, a long name, a missing value, an empty collection, and several similar items. Similar items reveal whether people can tell records apart.
- Every visible action must work within the agreed scope. Remove dead navigation, decorative controls, invented metrics, fake activity, and filler copy.

## 2. Follow the Project's UI System

- Before building, open the closest existing screen and inspect its implementation. Identify the shared components, design tokens, layout patterns, and wording used for the same kind of work.
- Reuse the actual project components for buttons, links, fields, selects, date pickers, checkboxes, switches, tables, menus, dialogs, navigation, and feedback. Use their supported sizes, variants, and states.
- Use project tokens for type, color, spacing, corners, borders, icons, shadows, and motion. When a component is missing, build it from existing primitives. For a new product, establish a small shared foundation before styling individual screens.
- Style every visible control intentionally. An unstyled browser button, select arrow, file input, or calendar trigger beside custom controls fails review. Preserve native semantics, keyboard behavior, autofill, and platform pickers.
- Inspect components both closed and open. Check menu items, selection, focus, empty results, errors, and disabled states. A polished trigger with an inconsistent overlay is unfinished.
- Apply the same system to UI that appears later. Added rows, expanded fields, validation messages, loading states, and confirmation dialogs must look like part of the same product.
- When several screens share a defect, fix the shared component. Avoid maintaining local copies that gradually diverge.

## 3. Compose the Screen Around the Work

- Choose the layout before assembling components. Use rows to scan, aligned columns to compare, grids to browse visually, and focused pages for substantial work.
- Give each screen or active pane one visual starting point. Give the main task the most useful space. A read-only screen can have no primary button.
- Use persistent navigation when people regularly switch destinations. Add a second pane when two things need to stay visible together, such as a record and its supporting evidence. Remove panes that merely echo nearby content.
- Check the first viewport on a typical laptop and phone. People should see the screen's purpose and the first meaningful field, record, result, or action. Reduce oversized headers and introductory copy when they push the work out of view.
- Size regions for their contents. A short code, a date, a paragraph, and a comparison table need different widths. Use two-column forms only where fields naturally belong together and remain comfortable to read.
- Group with spacing and alignment first. Use a divider for a light boundary. Use a card when its contents form a unit people scan, compare, select, or act on together. Avoid nesting multiple cards around one task.
- Match density to the work. A queue should show enough rows to scan. A difficult decision needs room for evidence. Remove unnecessary wrappers, headings, and padding before shrinking text or controls.
- Keep actions close to their scope. Item actions belong beside the item. Page actions belong with the page. Keep destructive actions visually secondary during routine work.
- Design the reading order at narrow widths. When columns stack, put supporting information where the user needs it. A review summary needed before commitment belongs before the final action on mobile.

- **Never stack several full tables down one page (Mubashir, 2026-11-27).** A page that holds more than one list (for example Open, Recently closed and Patient actions; or Claims, Visits with no claim, Payments, Cards, Payment log, Arrangements, Benefits checks and Adjustments) must not pile them as tables the user has to scroll past and may never discover. Show what exists at the top: a row of tabs or a segmented switch with a count on each ("Open 3 · Recently closed 12 · Patient actions 0"), or summary tiles that each open their list, and show one table at a time. Empty lists collapse to a one-line state in that switch instead of an empty table with its own toolbar. A list that fails to load says so in its tab with a retry, and never shows three identical error boxes.
- **Every page shows its own title, top left, with no empty frame around it (Mubashir, 2026-11-27).** The top bar says where you are; the page heading names the page (Inbound, Send Forms, Patient Checklist). A page is never a heading plus one button over an empty area: it shows its list, recent items or a useful empty state. The main content keeps one shared, tight padding on every screen (no page-specific large gutters).
- **Keep the top of a list page to one band (Mubashir, 2026-11-27).** Title, tabs, search, view switch, filters and page actions sit in as few rows as fit (normally the heading row plus one toolbar row), never four stacked layers. No explanatory sentence above the table; put facts like "Hours based on" in a tooltip or the settings sheet. Columns size to their content: short values (dates, counts, chips) stay narrow and spare width goes to the column that needs it, never one huge empty column. When a row has one obvious detail view, clicking the row opens it (a side sheet); no separate "Details…" button.
- **Tabs and segmented switches read as one group (Mubashir, 2026-11-27).** The whole group has a visible outline and a tinted track, the selected option a clear filled surface (at least 3 to 1 against the track), and every segmented control uses the shared component so they all look the same.
- **Sheets and dialogs that review a record read like the visit note (Mubashir, 2026-11-27).** A calm header (who, when, status), one column of short label and value lines rather than a box per field, sections with small headings, and one action bar at the bottom: one primary action, the rest secondary or in a More menu. Never two stacked rows of four buttons.

## 4. Typography, Labels, and Visual Finish

- **Use Title Case for field labels.** Write "First Name," "Start Date," and "Contact Number." Preserve acronyms, brand names, and units such as "Account ID" and "Amount (USD)." Use sentence case for instructions, helper text, errors, and messages. Preserve user-entered text exactly.
- **Mark required fields with a small red asterisk directly after the visible label.** Explain it once near the start of the form with "* Required." Leave optional labels clean. Keep the label and marker together when text wraps.
- Drive the visible marker, accessible required state, and validation from the same rule. Use the native `required` attribute or the appropriate accessible equivalent. When a conditional field becomes required, update all three together.
- Reserve the red field outline and error message for an actual validation error. A required field should look ready for input before the user interacts with it.
- Establish distinct roles for page titles, section headings, labels, values, and supporting text. Use weight selectively. A form where every line is bold is difficult to scan.
- Align repeated elements to shared edges and baselines. Keep a label closer to its own control than to the preceding row. Align icons, text, prefixes, suffixes, and adjacent buttons. Check long values and enlarged text.
- Use one icon family with consistent size, stroke, and alignment. Give icon-only controls accessible names. Add visible text when an icon's meaning would otherwise be uncertain.
- Use color with a consistent meaning. Give the primary action clear emphasis. Keep secondary text readable. Pair meaningful colors with text, shape, or an icon.
- **Make buttons recognizable at a glance, not a row of identical flat boxes (Mubashir, 2026-11-27).** When several buttons sit together, the eye should find the right one by shape and color before reading. Give each action button a leading icon from the project's single icon set, chosen from one shared action-to-icon map (Save, Cancel, Add, Edit, Delete, Preview, Print, Refresh, Pull forward, Phrase, IPA, Sign, Send, and so on), so the same action always carries the same icon everywhere. Give each button a role with its own look: one filled primary for the main outcome, tinted buttons for tools that act on the current field or card, outlined secondary for other actions, quiet ghost for low-priority actions, and red only for destructive ones. Color follows the role, never decoration, and every role meets 4.5 to 1 for text and 3 to 1 for the button edge or fill. Keep the visible label; an icon alone is allowed only for universal actions (close, more, refresh) and then needs an accessible name and a tooltip. Icons go on buttons, menu items and navigation items, not on field labels or headings. The same applies to navigation lists such as the chart section list: each item gets its icon from the shared map, related items sit under small group headings, counts show as small tinted badges (a red badge only for something that needs attention), and zero counts are quiet or hidden so the numbers that matter stand out.
- **Never use the browser's built-in `title` attribute as a tooltip (Mubashir, 2026-11-27).** It appears late, cannot be styled, ignores the theme, and never shows on keyboard focus or touch. Every hover hint uses the shared Tooltip: it opens about 150 to 200 ms after hover or keyboard focus (and instantly when moving between neighboring items), sits close to its target without covering it, uses the theme's surface and text colors at readable contrast, wraps long text, and closes on Escape or when the pointer leaves. Disabled controls show their reason through the same Tooltip. Use `aria-label` or `aria-describedby` for screen readers instead of `title`.
- Use one plain term per concept throughout the product. Headings identify what follows. Buttons name their outcome. Placeholders give examples only when an example helps.
- Make visual identity come from the product's typography, content, imagery, and composition. Remove repeated subtitles, status badges that restate headings, icons on field labels and headings, and gradients or illustrations without a task or brand purpose.
- Inspect the populated screen as carefully as the empty state. Real records, long lists, validation errors, and partial progress should look as deliberate as the first impression.

## 5. Make Controls Feel Responsive

- **Every enabled button needs immediate press feedback.** Begin on pointer-down or touch-down. On a standard button, gently shrink the visual surface while held and restore it smoothly on release or cancellation. Reuse the project's established press behavior.
- For a new standard button, a scale near `0.98`, a press transition of 80 to 120 ms, and a return of 120 to 180 ms are useful starting values. Tune them on the actual control. For wide buttons, text links, and compact icon controls, use a smaller scale or a clear pressed surface color.
- Keep the hit area and surrounding layout stable. Scale an inner surface when needed. A press must never shift neighboring controls, clip the focus ring, or reduce the usable touch target.
- Show feedback on press and execute the action on valid activation. If the user presses, drags away, and releases, restore the resting state and respect the platform's cancellation behavior. Support keyboard activation.
- Distinguish hover, focus, press, selection, pending, and success. Press acknowledges input. Selection persists. Pending shows work in progress. Success confirms a known result.
- Acknowledge input within 100 ms where practical. For longer work, show pending feedback at the initiating control, preserve its dimensions, and prevent duplicate execution. Keep the action label understandable while loading.
- **Row hover moves as one piece (Mubashir, 2026-11-27).** A table row's hover, pressed and selected fill changes on the whole row at the same instant: no per-cell or per-row background transition, and no `duration-*` class on a row without `transition-none` (a duration alone fades the row while pinned cells snap, so some columns lag). The kit guards this in `row-fill.test.tsx`.
- Under reduced motion, use an immediate change in color, border, or surface. Disabled controls must remain visually distinct from controls that are processing an action.

## 6. Make Layout Changes Easy to Follow

- **When an action adds, removes, expands, or collapses content and moves visible neighbors, animate the change in occupied space.** Someone watching the next row, heading, or button should be able to follow where it goes.
- On add or expand, open the space progressively to the content's actual size. A fade can accompany the reveal. If the neighboring element jumps immediately and the new item fades afterward, the transition fails.
- On remove or collapse, close the occupied space and its gap together. Finish removing or hiding the element when the closing transition ends. Check both ends of the movement for a snap.
- On reorder, preserve item identity and show affected items moving to their new positions. Keep values, selection, and focus attached to the correct item.
- Keep a nearby element in view as a visual reference. Preserve scroll position when the result is visible. When scrolling is necessary, reveal only enough to show the result or next field. Coordinate scrolling and focus to avoid a second jump.
- After adding an item for immediate entry, focus its first relevant field. After removal, focus the next item, previous item, or Add control. Background updates must preserve typing focus and reading position.
- Make the final state understandable after motion ends. Give new items a visible identity. Keep expanded headings identifiable. Announce meaningful changes to screen readers. Someone who looks away briefly should still understand the outcome.
- Handle tall content, wrapped text, rapid actions, and interrupted transitions. Every accepted action must reach the correct final state. Reserve space for asynchronous content and keep controls steady while people aim at them.
- Respect reduced motion. Apply the final layout immediately and communicate the change through a visible state, sensible focus position, or status message.

## 7. Forms, Setup, and Search

- Ask only for information needed at this point. Reuse known values. Order fields the way people gather information. Reveal dependent fields when the relevant choice is made.
- Keep labels visible and associated with their controls. Use suitable input types, keyboards, and autofill settings. Support paste and harmless input variations. Explain unusual requirements before entry.
- Keep units visible during entry. Use a multiline control when the expected response needs several lines. Give short values enough room to read without stretching every control to the same width.
- For repeated items, keep each item's identity, key values, and actions together. Place Add where the next item will appear. Preserve existing entries during add, edit, reorder, and remove.
- Validate when the user has had a fair chance to finish. Put each error beside its field, identify the problem, and explain how to fix it. On submission, focus the first error or a linked error summary.
- Preserve valid answers after errors, Back, app switching, and recoverable failures. Distinguish create, edit, draft, and saved states. Saving a draft preserves the committed version. Canceling an edit returns to a predictable record or destination.
- Request permission when the user selects the feature that needs it. Make optional setup skippable. Provide an alternative after denial when one exists.
- Keep the search query and active filters visible with results. Allow individual filter removal. Give an empty collection and a search with zero matches different messages and next actions.

## 8. Actions, Data, and Recovery

- Before commitment, show who or what is affected, what changes, and any charge or loss. For bulk actions, distinguish selected records, the current page, and all matching records.
- Choose safe defaults. Offer Undo for reversible mistakes. Confirm costly or permanent actions with a specific button such as "Delete 12 files." Start paid or AI actions after an explicit choice. Disclose applicable cost, recurrence, and how to stop future runs.
- Confirm success only when the outcome is known. Check an uncertain result before retrying. For partial failure, identify the affected items and retry only those that failed.
- Design loading, empty, success, error, offline, and unavailable states where relevant. Keep usable content visible during background refresh. Give a clear next action. Make the reason for a temporarily unavailable action accessible by touch and keyboard.
- Give each value the subject, scope, unit, and period it needs. State shared context once. Name the baseline for changes. Distinguish zero, unknown, stale, loading, and unavailable.
- Combine values only when units and periods are compatible. Align comparable numbers and use consistent precision. Verify actionable totals, statuses, and deadlines against the system that enforces them.
- Preserve date-only values. Use the governing time zone for deadlines. Use an unambiguous date format when the audience or decision requires it.

## 9. Navigation, Devices, and Accessibility

- Follow platform conventions for destinations, Back, selection, and dismissal. Use a dialog for one short task and a page for substantial work. Avoid stacked dialogs. Return focus to a useful location after closing.
- Use WCAG 2.2 AA as the web baseline. Support keyboard operation, logical focus order, visible focus, accessible names, readable contrast, and adequately sized, separated targets. Give essential gestures a visible alternative.
- Allow wrapping and enlarged text. Keep full values accessible. Contain necessary horizontal scrolling within the component that needs it.
- Open menus, date pickers, tooltips, and dialogs near viewport edges. Check the first and last rows. Sticky headers, footers, and the mobile keyboard must leave focused fields, errors, and final actions visible.
- Keep essential information accessible without hover, color perception, precise pointer control, or catching a disappearing message.

## 10. Admin Panels and Dashboards

- Name the decision the screen supports. Monitoring needs exceptions and trends. Approval needs a queue. Investigation needs comparisons and supporting records.
- Give the main table, queue, or chart the largest useful area. Keep frequent filters near the records they affect. Add a metric when its value helps someone decide what to inspect or do.
- Keep the active account, organization, team, or location visible during consequential actions. For actionable metrics, show period, freshness, gaps, and a route to the matching records with the correct filters applied.
- In a queue, show what needs attention, why, who owns it, and the next action. Group repeated alerts about one unresolved issue.
- For permissions and approvals, show the effective outcome. Make clear who can do what, to which records, and when the change takes effect.

## 11. Final Design Pass: Empty, One, and Many

- **Empty.** Give the user one clear way to begin. If the page header and empty state offer the same action side by side, keep the one at the natural starting point. Explain only what helps the user begin.
- **One item.** Make the item easy to identify, inspect, and edit. Remove counts, repeated headings, and section descriptions that add nothing in this state.
- **Several items.** Make similar items easy to distinguish and compare. Before commitment, put the differences that could change the user's decision within easy reach. Use a compact review when checking the full entries would require scrolling back and forth. Keep incompatible units or periods separate.
- **Subtraction pass.** For each subtitle, badge, icon, divider, panel, and repeated action, name the question it answers or the task it helps complete. Remove it if adjacent content already does that job. Inspect the screen again before adding decoration.

## Release Checks: Use the Running Interface

1. **First glance.** At thumbnail size, does the right element lead? At actual size, can a first-time user identify the purpose and starting point within five seconds?
2. **Visual finish.** Compare the changed screen with an established screen at the same width. Inspect label casing, asterisks, type, spacing, alignment, icons, control sizes, and copy. Open overlays, add an item, and trigger errors. Catch styling that breaks after interaction.
3. **Press feedback.** Press and hold a primary button. Observe feedback before release. Release, cancel by moving away, and activate with the keyboard. Verify that the hit area stays fixed, focus remains visible, and the action runs once.
4. **Layout motion.** Watch a neighboring element during add, expand, remove, and collapse. It must move progressively and settle without a final jump. Test a middle item, the last item, tall content, and rapid repeated actions. Review a recording frame by frame if movement is unclear.
5. **Change tracking.** Look away during one transition. On return, can you tell what changed and where to continue? Repeat with keyboard navigation and reduced motion. Include older adults in representative testing when they are part of the audience.
6. **Task completion.** Start at the real entry point. Complete the task and find the result where users expect it. Reopen it, save a change, and cancel a second edit. Verify what persisted and where the user landed.
7. **Failure and recovery.** Test slow loading, failure, retry, double activation, Back, long or missing data, and the most costly plausible mistake.
8. **Device fit.** On web, check 320, 390, 768, 1280, 1440, and 1800 px where supported, plus widths immediately before and after each layout change. Check enlarged text, overlays, and nested scroll areas. On mobile, test the smallest and largest supported layouts, one-handed use, an open keyboard, and leaving and returning mid-task.
9. **User testing.** Give a representative user the goal without naming the control. Observe hesitation, backtracking, missed changes, and misunderstood results. Record user testing as unverified if it was not performed.
10. **Completion.** Fix visible regressions. Report what passed, what failed, and what remains unverified. Distinguish code inspection, screenshot review, running-interface checks, and representative user testing. Press feedback and motion remain unverified until observed in the running interface.