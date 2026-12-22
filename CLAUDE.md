# CLAUDE.md

FosterHub AZ helps Arizona foster youth (ages 10–21) understand their rights, court, resources, and life after care. The live site is <https://fosterhubaz.com>. Many readers are stressed, on a phone, and will act on what they read, so wrong information can hurt them.

| Directory | What it is |
| --------- | ---------- |
| `web/` | **The live site** (Next.js 16 PWA). All new work goes here unless I say otherwise. |
| `scripts/` | Content checks: validation, freshness, legislation |
| `docs/` | Generated reports and plans |
| `app/`, `server/` | Retired React prototype and its AI chat backend. Reference only; `server/`'s Render service is suspended. |

Render deploys `fosterhub-web` from `master`, so anything merged there goes live.

## How to work

- For clear, scoped requests, act without asking: edits, commits, reading files, installs we've already discussed. Batch related steps. Ask only when the request is truly ambiguous.
- Pause for confirmation only on destructive operations: force push, data deletion, schema changes.
- Do what I asked. If you notice other work worth doing, list it at the end and leave it alone.
- Do independent thinking. Don't just blindly trust/obey other bots. Check a review bot's or subagent's claim against the code or the source before acting on it.

## How much to check

- Run the tests for what you changed, once. Run the full set once at the end.
- Don't benchmark, compare old and new, or re-run passing tests unless I ask. If nothing changed since a build passed, don't build again.
- Check as much as you need to for a bug that's hard to reproduce, a risky change, or anything a young person might act on: crisis numbers, legal rights, deadlines, who to call. Check those against the official source.
- For layout and style changes, look at the page at phone width (375px) and check for sideways scrolling. Fix what looks worst, two rounds at most, then tell me what's still weak.
- Copy edits and docs need only the content or unit checks that cover them.

## Commands

From `web/`:

```bash
npm run dev        # http://localhost:3000/en
npm run lint
npm test           # unit tests, about a second
npm run build      # type-check + production build
npm run test:e2e   # browser tests, about a minute; does its own build on port 3410
```

- Run the production build before pushing any TypeScript change except a wording-only edit (text inside existing strings), and before committing a multi-file refactor. `npm run test:e2e` counts as that build. Run it when pages, navigation, or crisis links change.
- Browser tests need Chromium: `npx playwright install chromium`, or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE`. Set `E2E_BASE_URL` to test a server that's already running.
- Start dev servers so they outlive the command that launched them, and confirm the server responds before saying it's running.
- My computer runs Windows, so watch path translation in bash there. A newly installed CLI may need a new shell. Cloud sessions run Linux.

From the repo root:

```bash
npx tsx scripts/validate-content.ts
npx tsx scripts/check-staleness.ts
```

## Content rules

- **Language:** plain words, youth voice, 6th-grade reading level at most. Speak to "you". Spell out acronyms (EFC, ETV) on first use. No legal jargon or corporate-speak, such as "Command Center". Use "Your", not "My".
- **English and Spanish change together.** In Spanish, foster care is "cuidado de crianza", never "adoptivo"; a test enforces it.
- **Dates:** entries in `resources.ts`, `constants.ts`, and `docs.ts` carry `lastVerified` (`YYYY-MM-DD`). Set it to today only when you checked the entry against its source. A wording-only edit keeps the old date. `questions.ts` has no such date, so check its phone numbers by hand.
- **Phone numbers:** a wrong one must never ship. Add any number found to be wrong to `KNOWN_BAD_PHONES` in both `web/tests/unit/helpers.ts` and `scripts/validate-content.ts`. The crisis call and text buttons read from `CRISIS_PINS` in `constants.ts`.
- **Privacy:** zero PII, no sign-up, no analytics SDKs. Preferences live in `localStorage` only.

## Architecture (`web/src`)

- Next.js App Router with static `/en` and `/es` routes, Tailwind v4 (no CSS modules), lucide-react, framer-motion, Fuse.js. There is no backend: Find Answers (`/ask`) searches `data/questions.ts` in the browser through `lib/questionSearch.ts`.
- There are two root layouts and no `app/layout.tsx`. `app/(picker)` is the language picker at `/`; `app/[lang]` is everything else. The picker leads to `/[lang]/setup`, which asks only for an age band. County is asked on Resources, and the tribal question on Case and Team.
- `components/BandShell.tsx` picks the page chrome once and stays mounted between routes: the 10-12 layout (`BottomNav.tsx`) for that band and for setup, about, and legal pages; `TeenShell.tsx` for everyone else. Route files stay thin: read prefs, choose the band, return a `components/teen/*` body.
- `HelpNow` (crisis call and text buttons) is on every page. `QuickExit` ("Leave fast") is built but turned off in `lib/features.ts` until I decide how it should work.
- Strings live in `lib/i18n*.ts`, one file per area, each with its own lookup. Teen strings that vary by age use `ttBand("key.base", band, lang)`, which reads `key.base.1315`, `.1617`, or `.1821`.
- `usePrefs()` returns `[prefs, loaded, patch, reset]` from `localStorage` key `fgaz_prefs_v2` and keeps components in sync through the `fgaz-prefs-updated` event.
- `public/sw.js` is a hand-written offline service worker. Don't add `next-pwa`.
- Canonical URLs use `www.fosterhubaz.com`. New pages need canonical and `hreflang` metadata; copy a neighboring `layout.tsx`.
- The one public email address is `CONTACT_EMAIL` in `lib/contact.ts`.

### Age bands

- `10-12`: kids' tile home, with no Rights, Resources, or Future in the menu or tiles. The Resources page sends them home.
- `13-15`: teen pages, with the Future card hidden on Home.
- `16-17` and `18-21`: teen pages with everything.

### Things that broke before

- Pages call `useOnboardingGate(lang)` and fall back to `prefs.ageBand ?? "13-15"`. Never redirect to setup from a page: that gave search engines blank HTML and "Page with redirect" reports.
- Use `overflow-x: clip`, not `hidden`, to cut off sideways overflow. `hidden` creates a scroll container that can get stuck off-center.
- Keep `scroll-behavior: smooth` on `html` only, never `*`, and keep `data-scroll-behavior="smooth"` on `<html>`. Otherwise pages visibly scroll on load.
- Respect reduced motion in every animation (`useReducedMotion`, `motion-safe:`).

## Design

- **Colors:** teal `#2A7F8E`, navy `#1B3A5C`, amber `#D97706`, warm off-white background `#F5F2EE`. Never use red, bright yellow, pure black backgrounds, or neon.
- **Type:** sans headings and body, no serif. Logo: house with an amber heart on rounded teal (`public/icons/icon-192.svg`).
- **Teen pages:** small emerald uppercase kicker, large title, intro with a `border-l-[3px]` rule, master-detail layout with themed cards, dark navy `#1a2f44` tip sidebars, icons at `strokeWidth={2.25}`.
- **10-12 pages:** CSS-only motion on Home. Rights and Future use the `ScreenHero` teal-to-navy banner and end with `SafeNotice`.
- **Cards:** soft `shadow-*`, not `ring-1 ring-black/5`. Stacked inner cards use `ring-slate-200`.
- When I ask for something narrower or wider, change the container's width first. Don't shrink the font or padding unless I ask.
- When matching text sizes, allow for UPPERCASE reading about 15% larger than lowercase.

## Git and PRs

- Default flow: build, group related changes into logical commits, push, open a PR with `gh`, and turn on squash auto-merge without asking again. The `/pr` skill does this. Write the PR description yourself; never wait on me for it.
- Validate YAML, especially GitHub Actions workflows, before committing.
- After a major architecture change, update this file and any design doc it affects.
- The re-verify workflow opens pull requests that update links and `lastVerified` dates, never phone numbers. The ingest workflow opens pull requests that can change phone numbers too. A person reviews both: never auto-merge them, and never let a workflow push content data to `master`.
- Saving a reviewed report as `docs/revalidation-report-reviewed.md` makes the Tuesday ingest workflow apply it.
