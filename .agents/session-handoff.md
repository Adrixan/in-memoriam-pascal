# Session handoff: dependency security and sharp responsive UI

## 2026-12-24 exception removed (Code on Peter's delegation)
- `audit-exceptions.json` is now `[]` (withdrawn deepmerge GHSA-gcqx-w48m-w2h4 removed; README line updated). `npm run audit`, `npm audit` (0 vulnerabilities) and osv-scanner (no issues, 636 packages) green; no dependency change.

## 2026-12-05 weekly security update (rc code session from repo-security-scanner)
- cross-spawn 7.0.6 -> 7.1.2 (`npm update`, in range of eslint `^7.0.6`; GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh, GHSA-w3gc-668g-rf8f) and minimatch 11.0.9 -> 11.0.10 (override minimum `^11.0.3` -> `^11.0.10`; GHSA-3924-r96c-gp9w). Both dev/build-time only; the shipped bundle is unchanged.
- Commit `443bbaf`, merge `8cc6002` on `main`, pushed; CI (incl. E2E) and "Notify Lernspiele site" green. Local gates: `npm ci`, typecheck, lint, type-aware Oxlint, 130 unit tests, build, `npm run audit`, `npm audit` 0, osv-scanner clean, E2E 60/60 at load 5.6.
- deepmerge advisory GHSA-gcqx-w48m-w2h4 was withdrawn upstream (2026-11-16); exception kept as Peter's decision, removal proposed in `.agents/to-do.md`.
- Report: `~/sync/ai/security-scan/2026-12-05/in-memoriam-pascal.md`. Needs Peter: only the deepmerge exception proposal.

## 2026-11-29 merge of TypeScript 7 and Oxlint (rc code session, handed over from the aspiration)
- Merged `chore/ts7-oxlint` (`c768769`) as `c8251f0` on `main`, pushed; CI on `c8251f0` green (all jobs including E2E) and "Notify Lernspiele site" succeeded (publish = that workflow on push to `main`). `main` had not moved, so no rebase was needed.
- Gates in the main checkout: `npm ci`, build:engine, typecheck, lint, `oxlint --type-aware --type-check` (0), 130/130 unit tests, build, `npm run audit` (accepted deepmerge exception only), `npm audit` 0, osv-scanner clean, E2E 59/60 at load 34 on 4 cores, then the failing `tutorial-flow.spec.ts` alone 24/24 (`--repeat-each=2`) at load 2.
- Load note: `tests/engine/solution-contract.test.ts` runs about 4 to 6 s against vitest's 5 s default, on `main` and on the branch alike, so it times out while sibling sessions load the machine. Not a regression; a candidate for an explicit test timeout.
- Follow-ups are in `.agents/to-do.md` (type-aware rules, wrapper pointer bump, unit test timeout, CI step name). The wrapper session `Code: in-memoriam-pascal-android` was started on 2026-11-29 with the brief to bump `web/` to `873efe1` (no store upload); it reports to Peter. Tick that to-do once its push is on the remote.
- Needs Peter: nothing for this upgrade.

## 2026-11-29 TypeScript 7 and Oxlint (branch chore/ts7-oxlint, merged as c8251f0)
- Why: typescript-eslint 8.74 still declares `typescript >=4.8.4 <6.1.0`, and TypeScript 7 ships no classic compiler API. ESLint and typescript-eslint replaced by Oxlint 1.95 (`.oxlintrc.json`) with `oxlint-tsgolint` 7.0.2009 (`options.typeAware`); TypeScript 6.0.3 -> 7.0.2. Major upgrade: merge only with Peter's go (aspiration "Upgrade projects on an older TypeScript", 2026-11-29).
- Rule set equals the former config: the 85 effective rules of `eslint:recommended` plus typescript-eslint `recommended` under their oxlint names (default `correctness` category off, so no new rules), `react/rules-of-hooks`, `react/exhaustive-deps` (warn), `react/only-export-components` (`allowConstantExport`), and the 14 React Compiler rules of `eslint-plugin-react-hooks` loaded through oxlint `jsPlugins` as `react-compiler/*` (same severities). Not ported: `no-dupe-args` and `no-octal` (the oxc parser rejects both in modules), react-refresh `allowCompoundComponents` (no oxlint option). Existing `eslint-disable` comments keep working. `eslint` stays in the tree only as the peer of `eslint-plugin-react-hooks`.
- Oxlint with all default `correctness` rules on (including type-aware) reports 13 findings the old config never checked (4 no-base-to-string, 2 unbound-method, 2 no-floating-promises, await-thenable, restrict-template-expressions, no-duplicate-type-constituents, no-useless-empty-export, no-eval in the worker); a candidate follow-up.
- tsconfigs unchanged: TypeScript 7 accepts them (`alwaysStrict: true` included), `tsc -b` with the composite node project works. typescript-go writes empty `mappings` into the tracked `*.config.d.ts.map` files on `npm run build`; restore them before committing.
- Verified: `npm ci`, typecheck, `npm run lint` and `oxlint --type-aware --type-check src tests` (0 findings; planted violations caught), 130 unit tests, build, `npm run audit` (accepted deepmerge exception only), `npm audit` 0, osv-scanner 0, E2E 59/60 with the known Monaco timeout in "complete a level" (2 of 3 alone).

## 2026-10-28 audit gate, major upgrades, supply-chain cooldown
- Audit gate: Peter accepted GHSA-gcqx-w48m-w2h4 (deepmerge, no fixed release, build time only via vite-plugin-pwa > workbox-build > @rollup/plugin-node-resolve) on 2026-10-28; recorded in `audit-exceptions.json`. `npm run audit` (`scripts/audit.mjs`) fails on every other advisory and fails closed (exit 2) when npm audit itself errors; CI runs it instead of `npm audit --audit-level=low`. Verified: exit 0 with the exception, 1 with an empty list, 2 with an unreachable registry. Remove the exception once deepmerge ships a fix or workbox-build drops it.
- Majors moved (latest major per Peter's named targets): vite 6 -> 8.3.5, vitest 4 -> 5.0.5, vite-plugin-pwa 0.21 -> 2.0.0, @vitejs/plugin-react 4 -> 6.1.2 (6 is the line for Vite 8), eslint and @eslint/js 9 -> 10, eslint-plugin-react-hooks 5 -> 7.1.1, eslint-plugin-react-refresh 0.4 -> 0.5.7, globals 16 -> 17, typescript 5 -> 6.0.3, @testing-library/jest-dom 6 -> 7.0.1, @types/node 25 -> 26. Explicit devDependencies added: `terser` (Vite 8 needs it for `minify: 'terser'`, it was only present transitively) and `@testing-library/dom` (required peer of jest-dom 7 and Testing Library React).
- Blocked: TypeScript 7 (typescript-eslint 8.72.1 peer `typescript >=4.8.4 <6.1.0`).
- Refactors: Rolldown `codeSplitting.groups` replace object-form `manualChunks` (`rolldownOptions`); `import.meta.dirname` in Vite/Vitest configs; tsconfig drops deprecated `baseUrl` and lists `types: ["node"]` (TS 6 no longer loads all @types); IntersectionObserver mock gains `scrollMargin`; ESLint flat config via `defineConfig`/`globalIgnores`, `reactHooks.configs.flat.recommended` (all React Compiler rules) and `reactRefresh.configs.vite()`. Code fixed for `set-state-in-effect`: HomePage TypingEffect restarts through a `key` and counts steps in one state; TutorialPage resets per-level validation while rendering a new `levelId` and validates runs from an interpreter-store subscription (`useEffectEvent`) on the transition into success/error. One deliberate difference: a stale finished run from before the page mounted is no longer validated on mount (it was validated against empty code). `preserve-caught-error`: test error now carries `cause`.
- Cooldown: every `^x.y.z` minimum (and override) is at least 24 h old; react-router-dom stays at `^7.18.4` (7.18.5 was under 24 h). Dependabot npm and github-actions entries have `cooldown: default-days: 1`. `.agents/dependency-policy.md` updated.
- Verified after `npm ci`: typecheck, lint, 121 unit tests, build, `npm run audit`, E2E 60/60 in the first full run; the second full run had one Monaco typing timeout in `tutorial-flow.spec.ts` ("complete a level"), which passed alone 12/12 and 5/5 with `--repeat-each=5` (known load flakiness).

## 2026-10-28 unpinned dependencies
- New policy (global rules): no exact pins; manifests name the latest release as the minimum. `@fontsource/ibm-plex-mono`, `@fontsource/press-start-2p` and `@fontsource/vt323` went from exact `5.3.0` to `^5.3.0` (5.3.0 is latest). `typescript` went from `~5.7.3` to `^5.9.3` (installed 5.9.3).
- Kept cap: TypeScript stays on major 5 (`^5.9.3`). TypeScript 7.0.2 was tried and breaks the project: typescript-eslint 8.72.1 throws "does not support TS 7.0" (peer `typescript >=4.8.4 <6.1.0`) and `tsc` rejects the removed `baseUrl` option in `tsconfig.json`. TypeScript 6.0.3 is inside the typescript-eslint peer range but was not tried (major upgrade, needs approval).
- Lockfile refreshed with `npm update` (in-range updates such as i18next 26.5.11, react-i18next 17.1.9, react-router-dom 7.18.5, vite 6.4.5, zustand 5.0.16, typescript-eslint 8.72.1).
- Verified: typecheck, lint, 121 unit tests, production build, `npm ci`. E2E with system Chromium: 58/60 in the full run (two Monaco typing tests in `tutorial-flow.spec.ts` timed out under load), then `tutorial-flow.spec.ts` alone 12/12.
- Branch `chore/unpin-deps` pushed but not merged to `main` because the audit gate fails. Open audit finding (not fixable): GHSA-gcqx-w48m-w2h4 (CVE-2026-93753, low) in `deepmerge` 4.3.1 via vite-plugin-pwa > workbox-build > @rollup/plugin-node-resolve; every deepmerge release is affected and upstream has no fix; GitHub reviewed it on 2026-10-27, so the CI `npm audit --audit-level=low` gate fails on `main` too. Build-time only path on trusted config. Needs Peter's decision (accept with an audit exception, or wait for upstream).

## 2026-10-24 release audit remediation
- Patched transitive serialize-javascript to 7.1.4. Clean install, zero-finding audit, lint, typecheck, 121 tests and production build passed. Main `3daac4b` merged/pushed. Verification used the site `.scratch/remediation/in-memoriam-pascal` worktree; pre-existing local Pascal.js submodule changes remain untouched.

## CI follow-up (2026-10-21)
- Added `build:engine` and npm `predev`/`prebuild` hooks so clean checkouts generate the ignored Pascal engine bundle before Vite needs it.
- Aligned i18next 26.5.4 with react-i18next 17.1.0, upgraded jsdom to 30.1.3, grouped the coupled i18next updates in Dependabot, and set Node 22.22.2 as the supported minimum (including CI and README).
- Verified lint, typecheck, 121 unit tests, production build, and audit (0 findings). Focused interpreter E2E passed using system Chromium. The full 60-test E2E attempt exceeded the local five-minute limit. Preserve the pre-existing `external/pascal.js` modification; restore generated `playwright-report/index.html` before committing.

## Current state
- Previous production-readiness feature is merged to `main`; this follow-up is under verification before its commit/push.
- External `external/pascal.js` submodule remains unrelated and dirty. Keep its edits/untracked files isolated.

## This follow-up
- `npm audit` now reports 0 known vulnerabilities after compatible upgrades and overrides: Vite 6.4.4, Vitest 4.1.12, React Router 7.18.4, Monaco Editor 0.57.0, Jison 0.4.18; patched `underscore` and `dompurify` overrides.
- Removed unused direct dependencies: `framer-motion`, `idb`, `lucide-react`, `@axe-core/react`.
- Added `.agents/dependency-policy.md`, daily Dependabot npm/GitHub Actions updates including major-version PRs, and CI `npm audit --audit-level=low` gate.
- Refined CRT glow and anti-aliasing for sharper text. Tutorial content is capped and centered above 1600 px; added E2E viewport assertions at 1366, 1920, and 3840 CSS px.
- Switched Monaco to its tree-shakeable ESM entrypoint and worker import. Editor bundle fell from 3.66 MB / 917 KB gzip to 2.72 MB / 687 KB gzip while retaining offline editor support.

## Verification
- `npm audit --audit-level=low`: zero known advisories.
- `npm run typecheck`, `npm run lint`, `npm test -- --run`: pass (121 tests).
- `npm run build`: passes without chunk warnings; output has no empty React chunk.
- Full `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:e2e`: 60/60 pass, including desktop responsive viewports, tutorial, mobile, and accessibility checks.
- This workstation's project-scoped npm `allow-scripts` setting can reject nested `npm audit` invoked through `npm run`; direct `npm audit --audit-level=low` works. CI runs the direct command.

## Dependency freshness notes
- `npm update` refreshes packages within declared semver ranges. Several majors remain newer than the selected compatible major (for example Vite 8, ESLint 10, TypeScript 7, Vitest 5, PWA plugin 2); Dependabot now opens major update PRs. Migrate these with compatibility fixes and CI, rather than broad unreviewed force upgrades.
- Zero audit findings means zero advisories known to the configured npm audit database at scan time. It cannot guarantee absence of undiscovered vulnerabilities.

## Next
- Inspect staged diff; exclude generated Playwright reports/maps and preserve the dirty Pascal.js submodule.
- Commit and push intended app, dependency, security policy, and responsive UI changes to `main`.

## 2026-11-07: relicensed to PolyForm Noncommercial 1.0.0
- Peter's order: only he may make money from the games. `LICENSE` is the verbatim PolyForm Noncommercial 1.0.0 text with two Required Notice lines (copyright; selling or paid distribution needs a written licence from Peter); `package.json` license `PolyForm-Noncommercial-1.0.0`; README badge and licence section rewritten (content CC BY-NC-SA 4.0, contributions only with a written agreement). Versions before 2026-11-07 stay AGPL-3.0 for those who received them.
- Third-party parts stay under their own licences: submodule `external/pascal.js` and `public/external/pascal.js` (MPL-2.0), the forked compiler in `engine/` (MPL-2.0; long.js Apache-2.0, ieee754.js BSD-style). The README acknowledgement now links the real Pascal.js source (kanaka/pascal.js, as in `.gitmodules`).
- Added the missing OFL texts for the bundled @fontsource fonts in `public/fonts/` (shipped to `dist/fonts/`).
- Gates: `npm run audit` (accepted deepmerge exception only), lint, typecheck, 121 tests, build green; E2E left to CI (local full run is slow and flaky). The dirty `external/pascal.js` submodule stays untouched and uncommitted.

## 2026-11-15: Modern Web Guidance run (web-modernize timer)
- `legacy-scan` on `src/` and `index.html` (generated engine bundle, `engine/`, `public/external/`, submodule excluded): one finding, `ime-safe-enter-submit` in `OutputWindow.tsx`. Fixed by removing the custom keydown Enter handler on `#program-input`; the surrounding `<form>` with its submit button does the IME-safe native implicit submission (and the handler had called `onInputSubmit` twice per Enter).
- Commit `42ad112`, merge `149ad67` on `main`, pushed; "Notify Lernspiele site" dispatched the site release (success). Verified typecheck, lint, 121 tests, build, `npm run audit`, headless Chrome on `#/editor` (two readln, one line per Enter). CI run on `c86223e` passed including E2E.
- Report: `~/sync/ai/web-modernize/2026-11-15/in-memoriam-pascal.md`. No open proposals. Project still has no `AGENTS.md` (no browser policy, no named publish command; publish = push to `main` via the notify workflow).
- Note for later sessions: the app uses `HashRouter`, so the editor is at `/#/editor`; seed editor code through localStorage `editor-storage` (`state.freeCode`).

## 2026-11-15: i18n gaps, unused Pascal.js copy, Dependabot triage (rc code session of in-memoriam-pascal-android)
- i18n: 21 keys used in `src/` were in neither locale, so the English UI showed the German hint defaults and the German UI English validation and editor texts; the hint button's aria-label was the bare key `hints.revealHint`. All keys are in both `common.json` files (plurals via `count`), the ABOUT.PAS text on the home page and two English aria-labels go through i18n, `ErrorAnalyzer` returns a key of the new `errors:analysis` section instead of an English sentence, `HintDisplay` resolves the hint kind once (untyped level 2/3 hints were labelled "gentle") and translates its labels, and the tutorial page passes `error`/`keyword` to `validation.runtimeError`/`missingKeyword` (the panel showed `{{error}}`). Both locale files had a duplicate `tutorial` object (JSON kept the second; now the only one). New test `tests/unit/i18nKeys.test.ts`: every literal `t()` key and every `ErrorAnalyzer` description key exists in de and en, and both locales have the same keys. Template-literal keys are not covered by the test; keep them typed (as `ERROR_DESCRIPTION_KEYS`).
- Removed `public/external/pascal.js` (41 MB, 192 files, unused since the compiler fork in `engine/` ships in the worker chunk): `dist/` 47 MB -> 5.6 MB, precache 54 entries (5.1 MiB) instead of about 340. This also removes the underscore 1.1.7 advisory (GHSA-qpx9-hpmf-5gmw) the nightly scan reported. The service worker's `interpreter-cache` route is gone and `activate` deletes that cache from existing installs.
- Hint points (Peter, 2026-11-15): the first completion of a level awards 10 points (`HINT_POINTS_PER_LEVEL`); before, players had 3 points forever and hints 2 and 3 (10 and 15 points) were unreachable. No retroactive award for levels completed before this change (Peter, 2026-11-15: no back-pay).
- Dependabot: all 24 PRs handled. 17 patch/minor PRs closed by Dependabot after `npm update` plus raised minimums (b02b328); #25 closed as superseded; #51 i18next 27.1.1 and react-i18next 18.0.1 merged as dd2a08b (Peter's go; 27.1.2 was inside the cooldown); #1-#4 combined as e8a2b3d (checkout v7, setup-node v7, upload-artifact v7, download-artifact v8; Peter's go); #21 TypeScript 7 closed: typescript-eslint 8.72.2 still declares `typescript >=4.8.4 <6.1.0`.
- Merges `b63913b` and `5caa27a` on `main`, both pushed, CI green (all jobs including E2E with the new actions), "Notify Lernspiele site" succeeded for both. Local checks: typecheck, lint, 130 unit tests, build, `npm run audit` (accepted deepmerge exception only), E2E `tutorial-flow.spec.ts` 12/12 before the i18next bump and 10/12 after it with two Monaco timeouts at load 17, which passed 6/6 alone (`--repeat-each=3`), and a headless Chromium check of the hint panel and ABOUT.PAS in en and de on both versions.
- Local note: `@playwright/test` 1.65.1 has no downloaded browser here; local E2E and scripts use `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium` or `executablePath: '/usr/bin/chromium'`.
- Open: hardcoded English strings remain elsewhere (for example aria-labels outside the tutorial page and the `ErrorAnalyzer` suggestion texts, which no component renders today); the project still has no `AGENTS.md`.

## 2026-12-12: ui-smells fixes merged and released (release agent R4, Peter: "Proceed with release of all ui changes for all projects")
- Merged `fix/ui-smells-2026-12-11` (2e37a55) into `main` as `be9b04f`; lint, typecheck, 130 unit tests, `npm run audit` (accepted deepmerge only), build; CI incl. E2E and CodeQL green; pushed; fix branch deleted. Audit report: `~/code/ui-smells-alle-bestehenden-uis-gege/reports/in-memoriam-pascal.md`.
- Released with `npm run release` in `~/code/lernspiele.aufner.org`: release `20261212042307-2610624`, 708 files match SHA-256, 33 game URLs and 1 redirect return HTTP 200, backup `~/lernspiele-backup-20261212042307-2610624.tar.gz`.
- Android wrapper: `app/build/patches.ts` matches the old free-card strings in `common.json`, which this fix changes; the pin move (release agent R5) must update the patch list in the same change. Open items: see the audit report.

## 2026-12-12: design items #12 to #17 (design agent D3, Peter: "proceed with the best option")
- Branch `fix/design-2026-12-12` (ee93448), merged into `main` with `--no-ff`. Decisions: `~/code/ui-smells-alle-bestehenden-uis-gege/docs/design-decisions.md`.
- #12: the retro component classes (`.retro-btn` to `.retro-input`) sit in `@layer components`; Tailwind utilities now win over them (hamburger and "Lektionen" hidden on desktop; `px-2 py-1`, `text-sm` on retro buttons now apply).
- #13: home "Beispiel ausführen" calls `openExample()` (`src/lib/openExample.ts`) and runs it in `#/editor`; "Alle Beispiele anzeigen" goes to the new `#/examples` list (grouped by topic). The editor store keeps the user's own program in `stashedCode` (persisted) with a "Meinen Code zurückholen" button; the editor's reset now uses the store default.
- #14: German texts for aria-labels, toasts, level status marks, "LEKTION 01", output error prefix, editor subtitle, error boundary and 404; editor page errors translated like the tutorial; validation messages via `src/services/validation/messageKeys.ts` (level key without the `validation.` prefix, then a generic German key), guarded by `tests/unit/validationMessageKeys.test.ts`; 16 missing example titles added (de, en).
- #15: hints only in HintSystem (LevelInstructions `showHints={false}`), OutputWindow without its own title, status "Programm beendet" unless the check passed.
- #16: feature cards replaced by a `<dl>` list with rules. #17: footer link `https://github.com/Adrixan/in-memoriam-pascal`.
- Android wrapper: `app/build/patches.ts` matches the old footer anchor (`href="https://github.com"`); update it at the next pin move. The patched common.json strings are unchanged.
- Gates: lint, typecheck, 134 unit tests, `npm run audit`, build; E2E 57/60 locally (temporary config, 127.0.0.1:5194, one worker): the two `debug-*` specs hard-code localhost:5173 and `tutorial-flow` "user can type code" is flaky on the baseline too. Push to `main` triggers "Notify Lernspiele site".

## 2026-12-18: unslop polish (branch `work/unslop`, not merged, not pushed)
- Trajectory: audit fixes only (retro buttons without forced uppercase, hero path eyebrow and icon prefixes removed, static cursor and reduced-motion title, example cards flattened to a ruled list, `transition: all` narrowed); typecheck, lint, build, audit green; unit 133/134 at default timeout (the known `solution-contract` 5 s timeout, 134/134 with `--testTimeout=120000`); E2E 55/60 plus the 5 failures passing on rerun (`main` 50/60 with the same command). Second commit: closed mobile menu, closed level sidebar and collapsed level nav use `inert`, level links are named by their visible content (no serious axe findings at 390/1280; unit 134/134, E2E 60/60). Found, not fixed (also on `main`): hero "Mehr erfahren" (`href="#features"`) opens the 404 page under HashRouter.
