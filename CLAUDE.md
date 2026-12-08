# CLAUDE.md

# GDG Sydney back office (app.gdgsydney.com)

@AGENTS.md
@EVENT.md
@BRANDING.md
@PM.md

`PM.md` is the reference for routes, the data model, flows and env vars; `DESIGN.md` (admin tables, speaker badge) and `PRODUCT.md` cover design. Read them rather than re-deriving from code.

## Session startup

State the active work and the next concrete task from `PM.md`, flag blockers (missing env vars, unresolved dependencies, unclear requirements), and suggest the next step after each task. After a task, update `PM.md` to record what is true now, not a changelog.

## Commands

- `npm run dev`: dev server on :3000. **Reads and writes production Firestore**, so never click through admin actions here.
- `npm run lint`, `npx tsc --noEmit`, `npm run build`. `next dev` and `next build` share `.next`; check `pgrep -fl next` for stray servers before building.
- `npm test`: Node's own runner with native TypeScript (imports use `.ts`). One file: `node --test src/lib/formatting.test.ts`; one case: `--test-name-pattern "<name>"`. `formatting.test.ts` and the two files it checks are mirrored in the `gdg-sydney` repo: change them in both.
- Emulated stack for anything that writes: see PM.md, Operational notes.
- Data scripts in `scripts/*.mjs` take `--dry-run`; read one before running it against production.

## Architecture

- **Three front doors, one Firestore.** The organiser admin (`src/app/admin`, Firebase Auth Google sign-in → `__session` cookie, checked by `verifyAdminSession` in `src/lib/adminSession.ts` plus the `admins` collection), the speaker portal (`src/app/speaker/(portal)`, our own magic link → `portal_session` cookie, `requirePortalSession` in `src/lib/portalAuth.ts`), and unauthenticated routes (`src/app/api/submit-*` form endpoints with CORS for gdgsydney.com, `/api/public/*` read-only projections, and the signed-link confirm pages).
- **All data access is server-side through the Admin SDK** (`src/lib/firebase-admin.ts`); never import `firebase-admin` in a client component (client code uses `@/lib/firebase`, for admin sign-in). Mutations are server actions (`src/app/admin/*Actions.ts`, `actions.ts`), each of which calls `verifyAdminSession()` itself (directly or through a shared helper in the same file; a new action must too) and returns `{ error?: string }` for the UI to show in `Alert`.
- **`src/lib` holds the domain logic**, one module per concern, shared by admin actions, the portal and the API. Email builders are `*Email.ts`, reading the record's event through `eventCopy.ts`. Document shapes live in `src/lib/types.ts`.
- **Everything is scoped by `eventId`** and filtered/sorted in memory; there are no composite indexes.
- **Sends are explicit admin actions**, never side effects of a status change, and every one goes through `ConfirmAction.tsx`. Accept's confirmation may send the acceptance email too, because its button names it ("Accept and email") and the box can be unticked (`DecisionButtons.tsx`, `acceptThenEmail.ts`); nothing sends on its own when someone confirms.

## Coding conventions

- **App Router only**, server components by default; `'use client'` only for state, effects or handlers. Shared components in `src/components/`, page-specific ones beside their route.
- **Tailwind v4** first; config is `@theme` in `globals.css`. Inline styles or custom CSS only when a class can't express it; no CSS modules or styled-components. Colours and fonts per `BRANDING.md`.
- **Strict TypeScript**, no `any`; every Firestore document shape has an interface.
- **Descriptive names**: no single letters, abbreviations, or `data` / `item` / `temp`.
- **Errors are always caught and shown in plain English**, never raw errors or status codes. Server, network and save failures go to `src/components/Alert.tsx` (bottom-left, stays until dismissed). Form validation shows under the field with `aria-invalid` and `aria-describedby`, and focus moves to the first field to fix.
- **Images** use `next/image`, with URLs from Firestore pointing at Firebase Storage. No image files in the repo or `public/`.
- **Loading states** are skeletons, never spinners or blank sections.
- **Accessibility:** a descriptive `aria-label` on every interactive element; WCAG AA contrast.

## Rules

- **No hardcoded secrets**: `.env.local` locally, `apphosting.yaml` plus Secret Manager in production. List a new integration's env vars in `PM.md` when adding it.
- **No hardcoded content**: speakers, schedule, sponsors, team and FAQ come from Firestore.
- **No payments**: ticketing is Humanitix.
- **Scope discipline**: don't add features beyond `PM.md` without checking first.
- **Firebase**: use the Firebase agent skills and the Firebase CLI (`firebase --version`; install with `npm install -g firebase-tools`) for deploys, emulators and config rather than the console.
- Email is Resend; forms are controlled components with native validation, no form libraries.

## Git

- **Commit as you work**, in small logical commits. Work on a branch, never on `main`: pushing `main` deploys, and changes reach it through pull requests.
- **Match the history's style** (check `git log`): one line, sentence case, saying what the change does in plain words.
- **No AI attribution** in commits or PRs. **Don't push unless asked.** When done, list what changed and the commits made.
