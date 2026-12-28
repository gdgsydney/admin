# GDG Sydney back office: project reference

What the app is now and what is left to do. The history is in git (`git log -- PM.md`).

## Overview

**What it is:** GDG Sydney's back office at `app.gdgsydney.com`. It began as the DevFest Sydney 2026 site (see `EVENT.md`); the public content now lives on the static Astro site gdgsydney.com (repo `gdg-sydney`), and this app keeps everything that needs a server: the admin, form endpoints, signed-link pages, the speaker portal and a read-only public API. It covers DevFest editions and general events (meetups, workshops). Bevy (`gdg.community.dev`) stays the source of truth for event listings, RSVPs, team and sponsors.
**Stack:** Next.js 15.5 (App Router), Tailwind v4, Firebase (Firestore, Auth, Storage), Resend.
**Hosting:** Firebase App Hosting, backend `devfest-sydney`, project `devfest-sydney-2026` (display name "GDG Sydney"; the ID can't change and moving isn't worth it). Pushing `main` deploys.

## Routes

### Public (all `noindex` except `/privacy`, reached by link only)
- `/`: chooses speaker sign-in (`/speaker`) or organiser sign-in (`/admin`)
- `/privacy`: the only page in the sitemap; covers the data this app holds
- `/speaker`: the speaker portal (below); `/speaker/sign-in` and `/speaker/sign-in/verify` are its only other pages. Badge edits open in place of the agenda card (`?edit=<speakerId>`); proposing, editing a proposal and saved talks open in a side panel on the right (`?propose`, `?propose=<savedTalkId>`)
- `/speaker/confirm`: an accepted speaker (DevFest or meetup) confirms
- `/speaker/thanks`: DevFest 2026 post-event form (mug address and/or Asana trial email)
- `/volunteer/confirm`: an accepted volunteer confirms, then sees the event's ticket and WhatsApp links
- `/volunteer/join`: a pool member answers an invite (areas and a note only)
- `/volunteer/unsubscribe`: "Don't invite me again"
- `/builder-showcase/confirm`: an accepted entrant confirms, then sees the showcase ticket link
- `/feedback` (pinned by `FEEDBACK_EVENT_ID`) and `/credits` (`CREDIT_WORKSHOP_SLOT_IDS`): DevFest 2026 only

Every confirm-style page acts behind a button, never on load, so mail scanners can't answer for someone. Each emails hello@gdgsydney.com once, on the transition, with `replyTo` set to the person.

### Admin (`/admin`, Google sign-in, emails in `admins`)
- **DevFest** (`/admin/devfest/*`; old paths 308 from `next.config.ts`, `/admin` redirects to proposals). The heading is an edition picker once there are two DevFests (`admin-devfest` cookie, `src/lib/adminEvent.ts`). Forms: Talk proposals, Volunteers, Showcase, Feedback, Credits (2026 only), Speaker gifts. Then Speakers, Crew, and Form results (one DevFest's analytics).
- **GDG Sydney:** All speakers (`/admin/people`, preview and edit with the portal's live card, `SpeakerCard.tsx`), Volunteer pool, Community overview (`/admin/analytics`, `src/lib/gdgAnalytics.ts`: what's waiting for a decision, linking to each queue with `?status=pending`, then events side by side and cross-event totals).
- **General events:** Meetup talks (`/admin/meetups`), Volunteers (`/admin/event-volunteers?event=<id>`).
- **Tools:** Links (UTM links). **Settings:** Events, Admins.

Design follows `DESIGN.md` (Admin tables): one labelled next step per row, the full card in a side panel, every modal the shared `AdminModal.tsx`.

### API
- **Form endpoints**, posted from gdgsydney.com (CORS from `src/lib/gdgSiteOrigins.ts`): `/api/submit-proposal`, `-volunteer`, `-showcase` (each open only while the current DevFest has that flow open; 503 if the event can't be read), `-meetup-proposal` (from gdgsydney.com/speak, refused without an `Origin`; rate limited), `-feedback`, `-credit-request`, `-speaker-gift`.
- **Public API** (`/api/public/*`, read-only, `no-store`, 503 rather than an empty list on a failed read so an Astro build keeps its old pages): `speakers`, `schedule` (current DevFest, 404 if none), `events/<id>/speakers`, `events/<id>/schedule`, `partners`, `labels`, `status` (`?event=`). Projections only: never emails or internal ids.
- `/api/admin/session`: session cookie exchange.

### Redirects (`src/lib/siteRedirects.ts`, spread into `next.config.ts`)
`devfest.gdgsydney.com` content paths 308 to the 2026 archive on gdgsydney.com; every other path there 308s to `APP_ORIGIN` with its query, so emailed tokens keep working. `/api/*`, `/_next/*` and `/__/*` are never redirected (a CORS preflight can't follow one). Rules match both `x-forwarded-host` and `host`, since behind App Hosting's CDN Next sees the backend's own address in `Host`.

## Data model

All through the Admin SDK. Firestore rules allow public reads only of `sponsors`, `partners`, `team` and `faq`, and a public create only on the unused `submissions` path. No composite indexes: lists are `where('eventId', '==', …)` sorted in memory (`src/lib/eventScope.ts`); add indexes if a collection passes a few thousand documents.

- **`events/{eventId}`** (readable ids: `devfest-2026`, `meetup-2026-12`): `type` (`devfest` | `general`), name, `startAt`, `endAt`, `timeZone`, venue, Bevy and Humanitix URLs, `ticketLowestPrice`, `ticketsOnSaleAt`, and `cfs` / `showcase` / `volunteers` blocks of `{ enabled, open, closesAt }`. Tickets close when the event ends. Helpers in `events.ts`, wall time in `zonedTime.ts`. Event settings are edited in `/admin/events`, not env vars.
- **`eventPrivate/{eventId}`:** links that unlock something (ticket access-code URLs, volunteer WhatsApp). Write-only in the admin, kept apart so no public projection can leak them.
- **`settings/site`:** `currentDevfestEventId` (which DevFest the form endpoints and `status` follow), `speakerPhotosUrl`, partner logos, prospectus URL.
- **`speakers/{speakerId}`:** a GDG-wide person (name, email, `emailNormalised`, tagline, bio, photo, links, `previousSlugs`), nothing about talks. Reused only when email AND name match (`findOrCreatePerson`, `src/lib/people.ts`): two 2026 speakers share an address.
- **`talks/{talkId}`** (id = the proposal id): `eventId`, title, abstract, format, track, level, `speakerIds` (lead first), `submissionId` or `meetupProposalId`. `speakerState.<speakerId>` holds per-presenter sends (ticket, calendar invite UID and sequence, thank-you).
- **Abstracts** are a small Markdown subset (lists, bold, emphasis, code, http(s) links), rendered by `MarkdownText.tsx` as React elements, stored and served as typed.
- **`submissions`** (DevFest) and **`meetupProposals`** (gain `eventId` only when accepted): status, reviewer notes, acceptance sent, `confirmByDate`, `speakerConfirmedAt`, the lead's ticket send. **Several proposals per person are allowed by design**: don't add email dedupe without asking.
- **Meetup availability:** `availableMonths` ('YYYY-MM') or `availableAnyMonth`; neither means not asked. The forms offer the current call's months (`MEETUP_CALL_FIRST_MONTH` / `MEETUP_CALL_LAST_MONTH` in `src/lib/meetupMonths.ts`, mirrored in gdg-sydney's `speak.astro`): February to June 2027, dropping each as it starts in Sydney; after June the question is hidden until the next call is set. Unranked on purpose.
- **`volunteerProfiles/{profileId}`:** a GDG-wide volunteer (contact, experience, dietary needs, photo, LinkedIn, `inPool*`, `isOrganiser` / `organiserRole` / `organiserSince`, `volunteerInvites.<eventId>`, `inviteOptOut`). Reused when email AND name match.
- **`volunteers`:** one signup per person per event, no person fields: `eventId`, `profileId`, motivation, areas, status, notes, roster (`assignedArea`, `assignedShift`), `showOnCrewPage`, acceptance, confirmation, ticket mark. Organiser rows (`isOrganiser: true`) have no signup behind them, so Remove deletes them.
- **`showcase`:** Builder Showcase entries.
- **`schedule`:** slots with `eventId`, `kind` (session / break / plenary), `title`, `talkIds`, `startTime`, `durationMinutes`, `room`, `isTentative`. Loaded by `scripts/seed-schedule.mjs`; 2026 slot ids have no event prefix, later ones do.
- **`savedTalks`:** a portal user's talks kept to propose later (`ownerEmail`, title, abstract, audience); a proposal made from one records `savedTalkId` and is a copy.
- **`portalSignInLinks`, `portalSignInRequests`, `portalSessions`, `meetupProposalRequests`:** ids are SHA-256 hashes, so nothing stored signs anyone in or names an address. Each has `expiresAt` (no TTL policy yet).
- **`sponsors`, `partners` (empty), `admins`, `feedback`.**
- **Pinned to DevFest 2026, due for deletion:** `speakerGifts`, `creditRequests`, `jobSeekers`, `jobListings`.

### Signed links
HMACs of document ids, all in `src/lib`. **Never re-key a document**: links already in inboxes would break. Production's secrets differ from `.env.local`, so a locally minted link won't validate there; rotating one invalidates every link sent.

| Link | Signs | Secret / prefix |
|---|---|---|
| `/speaker/confirm` | proposal id (unique across both collections) | `SPEAKER_CONFIRM_SECRET` |
| `/speaker/thanks` | speaker id | `SPEAKER_CONFIRM_SECRET`, `speaker-thanks:` |
| `/volunteer/confirm` | signup id | `VOLUNTEER_CONFIRM_SECRET` |
| `/volunteer/join` | profile + event | `VOLUNTEER_CONFIRM_SECRET`, `volunteer-invite:` |
| `/volunteer/unsubscribe` | profile | `VOLUNTEER_CONFIRM_SECRET`, `volunteer-opt-out:` |
| `/builder-showcase/confirm` | entry id | `SHOWCASE_CONFIRM_SECRET` |

## Flows

Every send, bulk action and destructive action (Undo acceptance, Remove, deleting a note), plus Accept and Not this time, asks first (`ConfirmAction.tsx`, `DecisionButtons.tsx`). Each send records `…SentAt` / `…SentBy` and a reviewer note and surfaces failures. Bulk sends go one at a time 600ms apart (Resend's rate limit). DevFest emails carry the DevFest wordmark, the rest the GDG Sydney logo (`emailLogoTag`).

### Speakers
- **DevFest:** proposal → accept → promote (finds or creates the person, creates the talk) → acceptance email (6-day `confirmByDate`) → `/speaker/confirm` → ticket email (confirmed only, enforced server-side) → calendar invite once scheduled (`method=REQUEST`, UTC, one UID per presenter per talk, rising SEQUENCE; update and cancel from the card) → thank-you after the event.
- **Rejection:** never automatic; per person within an event (`src/lib/rejectionEligibility.ts`), refused for anyone speaking or with a proposal pending. Invites them to a meetup.
- **Co-speakers:** a second id in `speakerIds`. No acceptance email (the lead answered); their own ticket, invite and thank-you.
- **Meetups:** gdgsydney.com/speak (or an agent) → `meetupProposals` → Accept on `/admin/meetups` picks an upcoming general event and creates the talk → acceptance email → `/speaker/confirm`. Moving an accepted proposal back deletes the talk, and the person if they have no other talk.
- **Agent submissions:** agents can fill in the /speak form, but the person sends it. The endpoint answers `403` to a request with no `Origin`. A form the /speak WebMCP tool filled in sends `via: 'webmcp'`, files as `source: 'webmcp'` and gets a "Filled in by an agent" chip; older `source: 'api'` proposals keep "Sent by an agent". Limits (`src/lib/meetupProposalLimits.ts`): 3 per address a day, 20 site-wide an hour, 429 with `Retry-After`.
- **Talks agreed outside the form:** `scripts/add-agreed-meetup-talks.mjs <talks.json> [--dry-run]` files each as an accepted, confirmed meetup proposal (`source: organiser`) with no email. The JSON holds emails, so it stays out of the repo.
- `/admin/devfest/speakers` rows are (talk, speaker) pairs: profile edits go to the person, talk edits only from the lead's row. Photos go to `speaker-photos/<id>/` (5 MB JPEG/PNG/WebP; `serverActions.bodySizeLimit` is 6 MB for this).

### Volunteers
- Public form → `volunteers` (finds or creates the profile) → accept → acceptance email (2-day `confirmByDate`) → `/volunteer/confirm` → ticket and WhatsApp links.
- Roster on DevFest > Crew: area, shift, photo (`crew-photos/<id>/`), a manual ticket-sent mark, CSV export, Add organiser.
- **Inviting back** goes only to the **volunteer pool**, an opt-in list (`inPool`, set by an admin for volunteers who asked to hear about future events; nobody by default). Invite from the pool page or Crew's "Invite past volunteers", for any event with volunteers enabled that hasn't ended. Organisers are never in the pool. Each invite links to `/volunteer/join` and carries an opt-out link; a reply files a pending signup (`tracking.ref = volunteer-invite`).
- Public listing needs `showOnCrewPage` (admin-ticked) plus confirmation. A consent question belongs on the gdgsydney.com form when it's built.

### Builder Showcase (DevFest only)
Entry → accept → acceptance email (2-day window, to the entrant, who passes it to co-presenters) → `/builder-showcase/confirm` → ticket link on the page or by email.

### Ticketing
Humanitix only. Prices aren't restated anywhere except `ticketLowestPrice`.

## Speaker portal (`/speaker`)

- **Sign-in is our own single-use magic link** (30 minutes, through Resend), not Firebase Auth. `/speaker/sign-in/verify` uses it from the browser as it opens; the server render only looks it up, so scanners that merely fetch can't burn it (ones that run JavaScript can, and the speaker asks again). The session is a random token in an httpOnly `portal_session` cookie scoped to `/speaker`, 30 days, revoked by deleting its `portalSessions` document. Limits: one link a minute, five an hour per address. Emails link to `/speaker/sign-in` (`portalSignInUrl()`), never to a sign-in link.
- **A session is an email address, not a person:** it shows every `speakers` person with that `emailNormalised` and every proposal with that `email`. Any address can sign in, and the form says the same thing whether or not it knows the address.
- **Profile edits go live at once** (tagline, bio, links, photo; not name or email, which move the public slug and stay with organisers). Organisers aren't emailed.
- **Proposing** uses the same validation, storage and confirmation email as the form endpoints (`src/lib/proposalFiling.ts`), always from the session's address; DevFest ones carry `tracking.ref = speaker-portal`, meetup ones `source = speaker-portal`.
- **Saved talks:** up to 50 per address; kept after proposing, so one talk can go to a meetup and later DevFest.
- **Status shows only what the speaker has been told:** "Under review" until the acceptance or rejection email has gone (or a talk agreed outside the form is recorded as confirmed). The agenda follows the same rule, using the lead's proposal for a co-speaker.
- **Editing:** a pending proposal, until an organiser decides (check and write share a transaction, `editOwnProposal`). An accepted meetup talk, once told, until the event, except its format (`editMeetupProposal`, which writes proposal and talk together). An accepted DevFest talk, once told, until the event, title and abstract only (`editAcceptedDevfestTalk`). Speaker edits stamp `editedAt` and show "Edited" in the admin; organiser edits don't. The admin editors keep a DevFest talk and its submission's title and abstract in step.
- **Not built:** withdrawing a proposal, co-speakers seeing a proposal filed under the lead's address.
- The badge and agenda design is in `DESIGN.md`.

## Required environment variables

| Variable | Purpose |
|---|---|
| `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` | Admin SDK service account |
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `_AUTH_DOMAIN`, `_PROJECT_ID`, `_STORAGE_BUCKET`, `_MESSAGING_SENDER_ID`, `_APP_ID` | Client SDK |
| `SPEAKER_CONFIRM_SECRET`, `VOLUNTEER_CONFIRM_SECRET`, `SHOWCASE_CONFIRM_SECRET` | Signed links (table above) |
| `RESEND_API_KEY`, `RESEND_FROM_EMAIL` | Email, from hello@gdgsydney.com |
| `NEXT_PUBLIC_RECAPTCHA_ENTERPRISE_SITE_KEY` | App Check (unset in production, so App Check has never run there) |
| `NEXT_PUBLIC_APP_CHECK_DEBUG_TOKEN` | App Check debug token for local dev |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 |
| `APP_ORIGIN` | `https://app.gdgsydney.com`; turns on the old-host redirect. Needs BUILD availability |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap and email links |
| `GDG_SITE_ORIGINS` | Optional CORS origins; default gdgsydney.com, www and `http://localhost:4321` |
| `DEV_OPEN_FLOWS` | `next dev` only: `true` opens every flow the current DevFest has enabled |

## Operational notes

- **Secrets:** adding one to `apphosting.yaml` doesn't create it, and the rollout fails with "Misconfigured secret … versions/latest". Run `firebase apphosting:secrets:set NAME --project devfest-sydney-2026 --data-file - --force`, then `firebase apphosting:secrets:grantaccess NAME --backend devfest-sydney`, then redeploy: `firebase apphosting:rollouts:create devfest-sydney --git-branch main --project devfest-sydney-2026`. App Hosting rejects empty env values: to unset one, omit it.
- **Deploys come from the `gdgsydney/admin` repo** (App Hosting link `gdgsydney-admin`). After the repo moved, pushes silently stopped deploying until the backend was reconnected. If a merge doesn't go live, check which build `traffic` serves (`apphosting_list_backends`) first.
- **Admin Google sign-in runs through our own host:** production's `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` is `app.gdgsydney.com`, and `next.config.ts` proxies `/__/auth/*` and `/__/firebase/*` to `devfest-sydney-2026.firebaseapp.com`. It needs `https://app.gdgsydney.com/__/auth/handler` in the OAuth client's redirect URIs and `app.gdgsydney.com` in Firebase Auth's authorised domains; drop either and nobody can sign in. Local dev keeps the firebaseapp.com domain.
- **The calendar invite UID domain is a literal** (`devfest.gdgsydney.com`, in `calendarInviteEmail.ts`). Changing it orphans every invite sent.
- **Admin sessions** skip the revocation round trip (`adminSession.ts`, cached per request); the `admins` lookup is what locks a removed admin out. Session cookies are per host.
- **Migrations** are `scripts/` with `--dry-run`, additive first, removing old fields in a later pass. `cleanup-speaker-fields.mjs` and `cleanup-volunteer-fields.mjs` have run; rerun their dry runs as a cheap check nothing writes the old fields back.
- **Emulated local dev, for anything that clicks in the admin** (a stray click on `next dev` once deleted a real speaker's talk; `scripts/restore-undone-acceptance.mjs` put it back). Four terminals: `JAVA_HOME=/opt/homebrew/opt/openjdk@21 npm run emulators` (project `demo-gdg-sydney`, never a real one), `npm run mail:emulated` (catches mail in `.emulator-mail/`), `npm run seed:emulated` (wipes and reseeds made-up `@example.com` data in every state), `npm run dev:emulated` (http://127.0.0.1:3001, built into `.next-emulated`). Sign in with `document.cookie = "__session=<.emulator-mail/admin-session-cookie.txt>; path=/"`. Storage uploads fail there rather than reach the real bucket.
- **Dependencies:** a moderate Next advisory and the bundled PostCSS ones are fixed only in Next 16 (the PostCSS ones need attacker-controlled CSS, which we never take).

## Plan: one GDG Sydney site

**Goal:** use what was built for DevFest across the whole year. Content that can be built ahead of time lives on `gdg-sydney` (Astro, static); anything needing a server lives here. "All of GDG" stops at what Bevy already does. `gdg-calendar` and `gdg-syd-check-in` stay separate and would read the public API.

**Decided:** separate speaker and volunteer profiles (revisit if volunteers ever sign in); meetups use the same speaker and volunteer management as DevFest; two event types only.

| Stage | Status |
|---|---|
| 0. 2026 clean-up promised on `/privacy` | **Open**, waiting on outside steps (Next tasks) |
| 1. Public API, rebuild trigger on admin saves | API done; trigger to be built with 4g |
| 2. DevFest pages in Astro | Done, as a frozen snapshot (`gdg-sydney` `src/data/devfest-2026.json`) |
| 3. Domains and redirects | Done |
| 4a–4f. Events, `eventId` everywhere, people and talks, volunteer profiles and pool, copy from the event, meetup talks in general events | Done, migrated and cleaned up |
| 4g. Starter guides into Firestore | **Not started** (issue #24) |
| 5. Meetups through the pipeline | Intake to confirmation done. Rejection, tickets, invites and thank-yous for meetups not done |
| 6. Speaker portal | Done, linked from the speaker emails and gdgsydney.com/speak |

**4g:** a `starterGuides` collection (today `gdg-sydney/src/data/starterGuides.ts`, 33 guides, logos in Storage under `guide-logos/`), an admin editor, `/api/public/starter-guides`, and the stage 1 trigger (a `repository_dispatch` on `gdg-sydney`) on save, built once and reused for speakers, schedule and sponsors.

**Known limits:** the public projection is one entry per talk, so a person with two talks at one event gets a second slug (`-2`). Yuting Mao is stored under Qasim Tariq's email, so that address's portal shows and edits both profiles (left as is).

### Open decisions
- **States that flip by date** (tickets on sale, deadlines) on static pages: a browser island asking `/api/public/status`, or a rebuild at each deadline. Pick per state at the next live edition.
- **Meetup proposals that don't fit the next meetup:** stay pending, or decline with an invitation to resubmit (decides whether a "held" status is needed).
- **Who can create events:** any admin, or only some. There are no roles.
- **Who maintains it:** two frameworks to keep up. Write it down if other organisers join, and explain the project ID in the README.

## Next tasks

1. **Stage 0, the 2026 clean-up**, each waiting on something outside the app:
   - **Job board** (`jobSeekers` 34, `jobListings` 6): share the two CSVs in `~/Desktop/devfest-2026/` with employers, then delete both collections and the Desktop copies. The open-to-work CSV deliberately has no emails and only the 29 approved profiles, which is what the consent tick covered.
   - **`speakerGifts`:** once mugs have shipped and the Asana list has gone, "Delete all" on `/admin/devfest/speaker-gifts`.
   - **`creditRequests`:** once workshop credits are sent, delete on `/admin/devfest/credits`.
   - Then reword the matching `/privacy` sections to say the data has been deleted.
2. **Security:** rotate the reCAPTCHA key's secret (it once sat in `.env.local` under the site key's name), and decide whether to switch App Check on in production (site key `6Le24BgtAAAAAJ1QVOafS-AGT4QDQiwCbhgQKi9g`).
3. **Verify with a real send** to an organiser inbox (never exercised): a volunteer invite and `/volunteer/join` reply, and Accept on `/admin/meetups`. Use the Android event (`devfest-extended-android-for-the-agentic-era`) or a test general event.
4. **Dropdowns** (`src/components/Select.tsx`): not yet checked with VoiceOver, nor the DevFest picker (needs two DevFests) or Proposing as (needs an address with two profiles).
5. **4g, starter guides into Firestore.**
6. Optional: TTL policies on `expiresAt`: `gcloud firestore fields ttls update expiresAt --collection-group=portalSessions --enable-ttl --project devfest-sydney-2026`, and the same for `portalSignInLinks`, `portalSignInRequests` and `meetupProposalRequests`.
