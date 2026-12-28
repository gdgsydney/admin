---
name: GDG Sydney back office
description: The speaker portal and admin at app.gdgsydney.com, in the gdgsydney.com family.
colors:
  google-blue: "#4285F4"
  google-blue-deep: "#1967d2"
  google-blue-light: "#8ab4f8"
  google-green: "#34A853"
  google-green-deep: "#188038"
  google-yellow: "#f9ab00"
  google-red: "#EA4335"
  google-red-deep: "#d93025"
  google-red-light: "#f28b82"
  google-green-light: "#81c995"
  black-02: "#1e1e1e"
  surface: "#282828"
  surface-raised: "#303030"
  off-white: "#f0f0f0"
typography:
  display:
    fontFamily: "Google Sans, sans-serif"
    fontSize: "clamp(2.25rem, 6vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Google Sans, sans-serif"
    fontSize: "clamp(1.75rem, 4vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  badge-name:
    fontFamily: "Google Sans, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "Google Sans, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
  card-title:
    fontFamily: "Google Sans, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  agenda-heading:
    fontFamily: "Google Sans, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.55
  row-title:
    fontFamily: "Google Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.375
  body:
    fontFamily: "Google Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  body-small:
    fontFamily: "Google Sans, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Google Sans, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.43
  hint:
    fontFamily: "Google Sans, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
  data:
    fontFamily: "Google Sans Mono, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  data-small:
    fontFamily: "Google Sans Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
  data-chip:
    fontFamily: "Google Sans Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  input: "8px"
  alert: "12px"
  option: "16px"
  photo: "22px"
  panel: "24px"
  badge: "28px"
  pill: "9999px"
spacing:
  gutter: "16px"
  gutter-sm: "24px"
  row: "20px"
  panel: "24px"
  panel-sm: "32px"
  card-sm: "36px"
  section: "56px"
  column-gap: "80px"
components:
  button-primary:
    backgroundColor: "{colors.google-blue-deep}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
  button-primary-small:
    backgroundColor: "{colors.google-blue-deep}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "8px 20px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.off-white}"
    rounded: "{rounded.pill}"
    padding: "8px 20px"
  button-confirm-large:
    backgroundColor: "{colors.google-green-deep}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
  button-danger-outline:
    backgroundColor: "transparent"
    textColor: "{colors.google-red-light}"
    rounded: "{rounded.pill}"
    padding: "8px 20px"
  button-danger:
    backgroundColor: "{colors.google-red-deep}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "8px 20px"
  button-confirm:
    backgroundColor: "{colors.google-green-deep}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "8px 20px"
  chip:
    backgroundColor: "rgba(255,255,255,0.06)"
    textColor: "rgba(255,255,255,0.7)"
    typography: "{typography.data-chip}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  speaker-badge:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.off-white}"
    rounded: "{rounded.badge}"
    padding: "40px 20px 24px"
    width: "320px"
  speaker-badge-band:
    backgroundColor: "{colors.google-blue-deep}"
    textColor: "#ffffff"
    padding: "8px 0"
  agenda-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.off-white}"
    typography: "{typography.card-title}"
    rounded: "{rounded.badge}"
    padding: "28px 24px"
  agenda-card-empty:
    backgroundColor: "transparent"
    textColor: "{colors.off-white}"
    typography: "{typography.card-title}"
    rounded: "{rounded.badge}"
    padding: "32px 24px"
  agenda-pill:
    backgroundColor: "transparent"
    textColor: "{colors.off-white}"
    typography: "{typography.body-small}"
    rounded: "{rounded.pill}"
    padding: "8px 16px 8px 12px"
  stage-panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.badge}"
    padding: "{spacing.panel}"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel}"
  input:
    backgroundColor: "rgba(255,255,255,0.05)"
    textColor: "#ffffff"
    typography: "{typography.body}"
    rounded: "{rounded.input}"
    padding: "10px 20px"
  input-error:
    backgroundColor: "rgba(234,67,53,0.05)"
    textColor: "#ffffff"
    rounded: "{rounded.input}"
    padding: "10px 20px"
  alert:
    backgroundColor: "{colors.surface-raised}"
    textColor: "rgba(255,255,255,0.8)"
    typography: "{typography.body-small}"
    rounded: "{rounded.alert}"
    padding: "12px 16px"
---

# Design System: GDG Sydney back office

The token values are in the front matter above; this file says how they are used. BRANDING.md is the authority on the palette, contrast variants, surfaces and interactive states. Where a measurement isn't given here, the code is the source.

## Overview

**Creative North Star: "The Badge You'll Wear on the Day"**

The app sits on the same dark Black 02 page as gdgsydney.com, so a speaker arriving from `/speak` never feels they have left. Its one signature is the speaker portal's badge: the speaker's public profile as a lanyard badge, beside their year on a ruler and one large card for the talk that matters now. Everything else is quiet: flat opaque grey surfaces, pill buttons, sentence-case labels, and the four Google colours together only in the lanyard strap.

Density is low and reading is fast: a speaker visiting twice a year should see their badge, what needs them and what is next on the first phone screen. Colour is functional first: green means in or waiting on you, yellow means being read, blue is the action, quiet white means over. Motion has one curve and falls away under reduced motion.

## Colors

- **Blue:** core blue for focus rings, input focus borders, selected options and the Developer track dot, never behind white text. Blue 700 fills every primary button and the badge's "Speaker" band. Blue 300 is blue text: links, and text on a blue tint.
- **Green:** good or waiting on the speaker: talks in or coming up, done steps, "Confirm by" dates, save confirmations, the "Needs you" strip (30% border, 10% tint), and the agenda card's hairline when a spot waits to be confirmed. Green 700 is the Confirm fill; Green 300 is green text on a green tint.
- **Yellow:** under review, "Unsaved changes", missing-photo nudges. Text and small dots only, never a fill.
- **Red:** core red for the alert's border and icon and the input error tint; Red 600 for solid destructive buttons; Red 300 for all red text on dark.
- **Neutrals:** Black 02 for the page and sticky header (90%, blurred); `surface` for the badge, panels and editors; `surface-raised` for things above a card (the alert, menus, modals, the lanyard clip). Off White for headings and primary text. White at opacity: body 70%, secondary 60%, floor 50%; dividers 10%, decorative outlines 15%, control boundaries 35%.

### Named Rules
**The Deep Fill Rule.** A solid button with white text is always a deep variant (Blue 700, Green 700, Red 600).

**The Status Colour Rule.** In the agenda, colour is the status, the same on the ruler marker, the pill, the card's status line and its current step: green for to confirm, confirmed or coming up; yellow for under review; white (60% text, 40% dot) for given, not selected or passed. The words always say the same thing; colour is never the only signal.

**The Four Colours, Once Rule.** The four core colours appear together only in the lanyard strap. Elsewhere a card or row shows at most one track colour, as a small dot inside a chip.

## Typography

Google Sans for every word people read, Bold for headings and actions, Regular for prose; Google Sans Mono for data. The portal uses weights 400 and 700 only, no italics.

### Hierarchy
- **Display** (700, clamp(2.25rem, 6vw, 3.5rem), 1.02, -0.02em): full-page headings on the rare single-message pages (the portal's error state). Balanced wrapping.
- **Headline** (700, clamp(1.75rem, 4vw, 2.25rem), 1.25, -0.01em): the page's h1: "Your agenda", "Sign in to speak with us." (the sign-in page grows faster, at 6vw).
- **Card title** (700, clamp(1.5rem, 3vw, 2.25rem), 1.12, -0.01em): the talk's title on the agenda card and the empty-year card's line. Balanced wrapping; white at 80% once the talk is over.
- **Badge name** (700, 1.5rem, 1.25): the speaker's name on the badge. A paragraph, not a heading, because the badge sits before the page's h1.
- **Title** (700, 1.25rem): the badge editor's heading ("Edit your badge"). The side panel's heading ("Propose a talk") is 1.125rem.
- **Agenda heading** (700, 1.125rem): the Saved talks heading and the "Needs you" strip's heading.
- **Row title** (700, 1rem, 1.375): a talk's title in a saved-talk row or the "Needs you" strip.
- **Body** (400, 1rem, 1.625): prose and form values. Body small (0.875rem) for secondary lines, notes and the badge bio.
- **Label** (700, 0.875rem, white at 85%): form labels and legends, sentence case.
- **Hint and error** (400, 0.75rem): hints at white 50%, errors in Red 300, both under the field.
- **Data** (Mono 400, 0.875rem): saved-talk counts, deadlines. **Data small** (Mono 400, 0.75rem): ruler month labels, step dates, pill dates. **Data chip** (Mono 400, 0.75rem, line-height 1): event kind and track chips.

### Named Rules
**The Mono Is Data Rule.** Google Sans Mono sets dates, deadlines, counts and short metadata. Never names, titles, labels or body copy.

**The Sentence Case Rule.** Labels, buttons and headings are sentence case. No ALL-CAPS mono eyebrows, and nothing above the agenda card's title. The "Idea"/"Proposed" line in a saved-talk row and the "DevFest"/"Meetup" label over a ruler marker are data labels, not kickers.

## Layout

A centred container with the gutter: `72rem` for the dashboard, `42rem` for single-column forms and sign-in. The sticky header is 80px: logo left, Sign out right.

The dashboard is one column on phones: the "Needs you" strip (phones only), the badge with Edit badge and Propose a talk under it, then "Your agenda". From 1024px it is two columns (badge 340px, agenda the rest, 80px apart); the badge is sticky only when the window is at least 820px tall. With nothing on the year, the empty card's button is the only Propose a talk.

The agenda column is one stage, top to bottom: the year ruler at full width, the agenda card joined to the selected marker by a drop line, the other talks as a wrapping row of pills, then Saved talks. Editing the badge takes the card's place, beside the badge it previews, and the page scrolls to it only if its top is off screen. Talk forms (propose, edit a proposal or accepted talk, add or edit a saved talk) open in the side panel on the right instead, so the agenda stays put behind them. One form at a time.

Saved talks use a row grid: a narrow label column, then the content, rows split by a 10% white rule.

## Elevation & Depth

Flat by default: depth comes from tone (Black 02, then `surface`, then `surface-raised`), with at most a 6% white ring. The badge is the one lifted object; it hangs, so it casts a soft downward shadow, and its clip a small one. Things that float above the page for a moment have their own shadows: the alert (`shadow-xl`), menus and the dropdown list, the admin modal and the side panel.

### Shadow Vocabulary
- **Badge hang** (`box-shadow: 0 24px 48px -20px rgba(0,0,0,0.7)`): the speaker badge and the sign-in badge only.
- **Clip** (`box-shadow: 0 4px 8px -2px rgba(0,0,0,0.5)`): the lanyard clip.
- **Punched slot** (`box-shadow: inset 0 1px 2px rgba(0,0,0,0.6)`): the slot cut into the top of a badge.
- **Floating alert** (Tailwind `shadow-xl`): the bottom-left error alert.
- **Floating menu** (`box-shadow: 0 12px 32px rgba(0,0,0,0.45)`): the admin's More menus and the dropdown's open list, which float over the content they belong to.
- **Modal** (`box-shadow: 0 24px 64px rgba(0,0,0,0.55)`): the admin's modal (`AdminModal.tsx`).
- **Side panel** (`box-shadow: 0 0 64px rgba(0,0,0,0.6)`): the sheet an admin table row opens. The portal's floating card version takes the modal's shadow (`0 24px 64px rgba(0,0,0,0.55)`), since it floats free of the edge (`src/components/SidePanel.tsx`, drawn by `AdminModal.tsx`'s sheet variant).

### Named Rules
**The Only Thing That Hangs Rule.** Only the badge casts a shadow. Panels, cards, strips and rows stay flat and separate by tone. Things floating for a moment (alert, menus, dropdown, modal, side panel) are the exception.

## Shapes

Every button and chip is a full pill. Containers step down in radius as they shrink: badge, agenda card and the badge editor in its place at 28px; panels, editors and the "Needs you" strip at 24px; the badge photo at 22px; option cards and callouts at 16px; the alert at 12px; inputs and skeleton bars at 8px. The year ruler is all round ends.

## Components

### Buttons
- **Primary:** Blue 700, one per view (Propose a talk, Send, Save). A small variant sits beside secondary buttons.
- **Secondary:** transparent, 35% white border, off-white Bold; full size beside a primary.
- **Confirm:** Green 700, only for confirming a spot.
- **Danger:** Red 600 fill to commit a deletion; outline with Red 300 text for Remove photo or Discard changes.
- **States:** hover drops fills to 85% or brightens an outline to solid white; focus is a 2px Google Blue ring (Red 300 on danger fills); press scales to 0.97 (`.press`); disabled is 50%.

### Chips
- A 6% white pill in mono at white 70%: event kind, and the DevFest track led by a 6px dot in its core colour (white for Keynote). The dot is decoration; the word carries the meaning.
- Badge links (LinkedIn, GitHub, Website) are outline pills.

### Cards / Containers
- **Stage panel:** the badge editor, shaped like the agenda card; takes its place with the stage morph and puts focus in its first field.
- **Side panel:** the talk forms (propose, edit a proposal or talk, add or edit a saved talk), in `SidePanel.tsx`'s card layout: a `surface` card on the right, 512px wide (`max-w-lg`; the admin's sheet stays 672px for a whole record card), 16px from every edge (8px on phones), 24px corners. Its body is a size container, so the form's columns follow the panel, not the window: option cards two across from 24rem, the DevFest link fields and the "About you" summary row side by side only from 32rem, so at 512px they stack. The heading stays at the top with the form's title and a line on what happens; the fields scroll; the footer stays at the bottom with a progress bar over the buttons. The bar counts the required answers filled (the same list sending checks; for a saved talk, title, abstract and audience), Blue while partial and Green when complete, with the count written beside it ("2 of 5 required answers"). A click outside doesn't close it. Escape, Close and the form's Cancel do, but once anything has been typed they first ask "Discard what you've typed?" in a `surface-raised` strip over the footer, with Keep editing (focused, and what a second Escape does) and Discard (Red 600); keeping returns focus to where the speaker was. While a save runs nothing closes it. It opens with focus on its heading, with no ring (code-focused `tabindex="-1"` elements never draw one), or on the form's first field when the form names one (`data-autofocus`, the saved-talk title); on closing, focus goes back to the button that opened it. The count beside the bar is mono ("2/5 required answers"). The admin's side panel keeps the edge-to-edge sheet.
- **Needs you strip:** phones only, above the badge whenever a spot waits: "You're in. Confirm your spot.", each talk with its event, a green deadline and Confirm. On wide screens the agenda card opens on that talk instead.
- **Success box:** 10% green tint, green title. **Inline callout:** 15% white outline, no fill.

### Inputs / Fields
- 5% white fill, 35% border, white text, placeholders at white 60%. Focus per BRANDING.md. Errors: Red 300 border over a 5% red tint, message under the field via `aria-describedby`.
- **Dropdowns:** never a native `<select>`. `src/components/Select.tsx` is a select-only combobox looking like the field, its list in the top layer on `surface-raised`, opening upward when there is more room above; the chosen row is Bold with a blue tick.
- **Options:** radio choices are cards, selected with a blue border on a 15% blue tint. Checkboxes use `accent-color` blue with a solid blue focus ring.

### Navigation
- Sticky header, Black 02 at 90% with a backdrop blur, the GDG Sydney logo linking home and, when signed in, a Sign out pill. It stays put while the content changes.

### Speaker Badge (signature)
The speaker's public profile as a badge hanging from a GDG lanyard (`BadgeLanyard.tsx`, `SpeakerCard.tsx`, shared with the admin preview).
- **Strap:** four equal stripes, blue, red, yellow, green. **Clip:** a small `surface-raised` block with a slot.
- **Badge:** punched slot, square photo (or initials and "No photo yet"), name, tagline, a full-bleed Blue 700 "Speaker" band, then the bio (first block) and link chips. On phones, outside the editor, it ends at the band.
- Rests tilted -1.2deg from the clip; the sign-in badge hangs level and holds the form. Updates live while the profile editor is open.

### Year Ruler (signature)
Six months back to six ahead, today in the middle, each talk placed where its event falls.
- A 2px off-white line with month ticks and mono labels; the year rides on January. Phones show every other month, and a label under a marker is dropped.
- **Today:** an upright line labelled "Today".
- **Markers:** buttons with 32px hit areas holding a dot in the state colour; the selected one gets an outline. From 640px each is labelled with its event kind.
- **Drop line:** fades from the selected marker down to the card, hidden while a form holds the stage.

### Agenda Card
The talk that matters now: a spot to confirm first, then the soonest talk ahead, then the newest proposal in review, then the latest past one.
- Title, then the event, date and co-speakers, a track chip, and (except when confirming) a Bold status line in the state colour ("On stage in 52 days", "Under review since 20 Oct").
- **Step track:** Sent, In review or Accepted, Confirm or Confirmed, On stage (two steps for a talk with no proposal). Done is solid green, current the state colour with a halo, todo a hollow ring; the current step's date is in the state colour.
- **Actions:** Confirm your spot, Edit proposal or Edit your talk, or Propose it again (primary) when not selected.
- **Other talks:** outline pills under the card with a state dot, date and truncated title; on phones the main way to switch.
- **Empty year:** a dashed outline: "Propose a talk and it lands here.", a line on how meetups and DevFest take talks, and Propose a talk.

### Saved Talk Row
- Label column: "Idea" or "Proposed" over a mono count ("Not sent", "Once"). Content: Bold title, two-line abstract, where it has been proposed, actions right-aligned from 640px.

### Admin tables
The admin is a working tool: dense, scannable, one signal per fact.
- **Tables:** Talk proposals, Speakers and Crew are one `surface` panel with a header row and 7% rules. A row is the person or talk, a track or area chip, a status label, a labelled next step and an open arrow, in fixed-width columns; on phones it stacks. Proposals also keep a card view.
- **Status label:** a 6px dot and a Bold word in the state colour, no tint (`StatusLabel` in `Chips.tsx`), once per row, card or panel; never a tinted chip.
- **Status words** (`recordStatus.ts`, the one source): yellow when an organiser has something to do ("Pending", "Accepted, not emailed"), green when they're in or the next move is theirs ("Awaiting confirmation", "Confirmed", "Ticket sent"), white when it's over ("Not selected, emailed", "Archived"). A rejection is "Not selected" everywhere, matching "Not this time".
- **Chip:** the portal chip (`Chip` in `Chips.tsx`) for facts (track, format, GDE); yellow text marks a fact to act on ("Missing photo"). 12px is the floor.
- **Next step:** the one thing to do next as an outline pill ("Send acceptance email", "Send ticket"); nothing when there's nothing to do. Undo, Remove and the rest live in the side panel, never beside a send.
- **Side panel** (`SidePanel.tsx`): a row's full card in a native `<dialog>` sheet on the right (full screen on phones). Its actions are a row of labelled outline pills along the top, Remove as quiet text at the end (`PANEL_PILL_CLASSES` in `RailButtons.tsx`).
- **Modal:** always `AdminModal.tsx` on native `<dialog>`; errors raised inside show inside it.
- **Escape** closes one layer at a time: confirmation, modal, side panel.
- **Confirmation** (`ConfirmAction.tsx`): every send, bulk action and destructive action asks first in a panel under its button: a question naming the person, what happens, Cancel (focused first) and a confirm named for the action, Blue 700 for an email, Green 700 for an acceptance, Red 600 for a deletion or turn-down.
- **Decision:** "Accept" (Green 700) and "Not this time" (outline), both confirmed (`DecisionButtons.tsx`).
- **No side stripes:** cards are plain `surface`; track, role and type are said once, in a chip.

### Analytics
Community overview and Form results share `analyticsShared.tsx`.
- **Stat strip:** one panel of figures, label over a Bold number over a visible subtext (never a tooltip). A status dot only where the figure is a status. No icons or tints. Columns follow the count via a container query so no figure sits alone on a row; a subgrid keeps numbers level when labels wrap.
- **Waiting for a decision** leads the overview: a row per queue with pending items on an upcoming event, how long the oldest has waited (yellow from a week), linking to the queue with `?status=pending`. Nothing waiting is a single green status label.
- **Retention bar:** returning in green beside first-time in white 30%, always next to its words ("4 first-time, 2 returning").
- **Text:** each section opens with one takeaway sentence; term definitions live once, in a folded "What these figures mean" at the foot.
- **Folds** are `Disclosure`; Form results' tabs are the admin's filter chips (`FilterChipRow`).
- **Keeping it short:** the four newest events show, older ones fold under "Earlier events"; a lone source is a sentence, not a bar at 100%; on phones the events table becomes cards. Chart axes use round steps (1, 2 or 5 times a power of ten).
- A failed load raises the Alert (`LoadFailureAlert.tsx`) over a quiet empty state.

### Alert
The app's only error surface, bottom-left, `surface-raised` with a 40% red border, a red-tinted icon and a dismiss button. It stays until dismissed.

### Skeletons
Placeholders shaped like the page, pulsing 8% white bars. The dashboard's draws the strap, clip and tilted badge outline so the badge lands where it stood. No spinners.

### Motion
One curve, `--ease-settle: cubic-bezier(0.16, 1, 0.3, 1)`: 150 to 300ms for state changes, 300 to 450ms for panels.
- **Badge swing:** once per visit (sessionStorage), a damped pendulum drop to rest; otherwise a short rise and fade.
- **Tilt and sheen:** fine pointers only, up to 7deg toward the pointer. Never on a badge holding a form.
- **Ruler arrival:** the today line draws up, then markers pop in, staggered.
- **Stage morph:** choosing a talk or opening or closing the badge editor is a view transition of the stage alone (`agenda-stage`); the rest of the page doesn't move. No view transitions means an instant swap.
- **Rows** rise and fade in, staggered and capped at the sixth.
- **Modal, side panel and confirmation** settle in (the side panel slides from the right edge; the portal's card glides in from off screen in 400ms on `--ease-settle`, opaque from its first frame so the page never shows through). Side panels also leave: back the way they came in 200ms on Material's emphasised-accelerate curve (`cubic-bezier(0.3, 0, 0.8, 0.15)`), the backdrop lifting with them, before the panel unmounts; every close, including after a save, goes through `SidePanel`'s dismiss so none skips it. Reduced motion swaps the travel for a 200ms fade in and 150ms fade out; all with `backwards` fill, so no leftover transform traps the fixed-position Alert.
- **Reduced motion:** no swing, tilt, travel, stagger, draw, pop, morph or press scale; everything else is cut to 0.01ms, and scrolling to a panel is instant.

## Do's and Don'ts

### Do:
- **Do** build depth from the `surface` and `surface-raised` greys on Black 02, never translucent white cards.
- **Do** open the badge editor in the agenda card's place with the stage morph, and talk forms in the side panel; never stack a form above the card.
- **Do** put field errors under the field and server errors in the bottom-left alert.
- **Do** use skeletons shaped like what they stand in for.

### Don't:
- **Don't** put white text on the core Google colours, or use the four together outside the lanyard strap.
- **Don't** set names, titles or body copy in mono, or add ALL-CAPS eyebrows.
- **Don't** shadow panels, cards or rows, or give a card a coloured side stripe or a tinted status chip.
- **Don't** let a send or destructive action act on one click: route it through `ConfirmAction`.
- **Don't** tilt or animate a badge that holds a form.
