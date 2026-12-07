# GDG Brand Guide

Sources: the Google Developer Groups Brand Guide for Organizers, and the DevFest 2026 Brand Assets deck (Google Slides) for official logos, key art and templates. Brand questions: your regional lead or gdg-support@google.com.

## Naming

- **Google Developer Groups** in full on first use; each group is **GDG [City]**, e.g. GDG Sydney.
- On social media, organisers are **GDG Organizer** (not GDG Lead).

## Type

Google Sans and Google Sans Mono, local woff2 files in `src/fonts/` at weights 400, 500 and 700, no italics, mapped to `font-sans` and `font-mono` in `globals.css`.

- **Google Sans:** Bold (700) for headings, CTAs and hero text; Regular (400) for body, captions and labels. Don't bold everything.
- **Google Sans Mono:** short lines, data labels (times, dates, metadata). Never long-form copy, and never people's names.

## Colour

Tokens live in the `@theme` block of `src/app/globals.css` (there is no `tailwind.config.ts`). Always use the utilities, never hex.

| Token | Hex | Use |
|---|---|---|
| `google-blue` | `#4285F4` | Primary, links, Developer track |
| `google-green` | `#34A853` | Success, Builder track |
| `google-yellow` | `#f9ab00` | Warnings, Workshops and Showcase. Yellow 600, **not** `#FBBC05` |
| `google-red` | `#EA4335` | Errors, speakers, Spotlight track |

The core colours fail AA as small text in several places, so the site adds Material shades:

| Token | Hex | Use |
|---|---|---|
| `google-blue-deep` / `green-deep` / `red-deep` | `#1967d2` / `#188038` / `#d93025` | Solid fills carrying white text |
| `google-red-light` | `#f28b82` | Red text on dark surfaces |
| `google-blue-light` | `#8ab4f8` | Blue text anywhere on dark (core blue is 4.1:1 on a card) and on a blue tint |
| `google-green-light` | `#81c995` | Green text on a green tint (core green is 3.9:1 there) |

Yellow clears AA on its tint, so it stays on the core colour. Keep the core colours for accents, outlines, tints and large type. The guide's halftone and pastel palettes aren't used here.

## Surfaces

The whole app uses gdgsydney.com's treatment: a Black 02 page, the GDG Sydney logo (not the DevFest wordmark), pill buttons (`rounded-full`) and sentence-case labels, not ALL-CAPS mono eyebrows. Pages opened from email links use the frame's minimal mode: the logo isn't a link and there's no footer.

| Token | Hex | Use | `text-white/50` on it |
|---|---|---|---|
| `bg-black-02` | `#1e1e1e` | Page | 5.2:1 |
| `bg-surface` | `#282828` | Cards and panels | 4.8:1 |
| `bg-surface-raised` | `#303030` | Modals, menus, popovers | 4.5:1 |

`text-white/50` is the minimum for text; on `surface-raised`, keep anything under 14px at `white/60` or above.

## Interactive states

- A border that is a control's only edge (outline buttons, inputs, selects) uses `border-white/35` or stronger, for 3:1. `/10` and `/15` are for decorative card outlines only.
- Focus must be at least as visible as rest: inputs pair `focus:border-google-blue` with `focus:ring-2 focus:ring-google-blue/40`; checkboxes use a solid `focus:ring-google-blue`. A translucent focus border alone is weaker than the resting border.

## Logo

Horizontal logo preferred, stacked when space is tight. Don't alter, recolour or distort it, and keep clear space around it. Use the DevFest lockups only where an asset must read as DevFest (DevFest emails carry the wordmark).
