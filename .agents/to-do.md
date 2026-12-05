# To-do
Follow-ups from the TypeScript 7 and Oxlint upgrade (merge `c8251f0`, 2026-11-29; Peter's go in the aspiration "Upgrade projects on an older TypeScript"). Each one is a separate change, not part of the upgrade.

- [ ] Type-aware Oxlint rules: turn on the default `correctness` category (type-aware via oxlint-tsgolint) in `.oxlintrc.json` and fix its 13 findings: 4 `no-base-to-string`, 2 `unbound-method`, 2 `no-floating-promises`, `await-thenable`, `restrict-template-expressions`, `no-duplicate-type-constituents`, `no-useless-empty-export`, `no-eval` in the interpreter worker (check whether the engine needs it; if so, a commented disable with the reason). Gates: `npm run lint`, `npx oxlint --type-aware --type-check src tests`, unit tests, build, E2E.
- [ ] Wrapper pointer bump: `in-memoriam-pascal-android` bumps its `web/` submodule to `c8251f0` (or the latest `main`) in its own `rc code` session, runs the wrapper gates, commits and pushes; no store upload and no `npm run play -- release` for this bump (Peter, 2026-11-29). Briefed on 2026-11-29; tick once that session reports it pushed.
- [ ] Unit test timeout: `tests/engine/solution-contract.test.ts` runs all levels in one test, about 4 to 6 s against vitest's 5 s default, and times out on a loaded machine (seen 2026-11-29 on `main` and the branch alike); give it an explicit timeout (for example 30 s) or split it per level with `it.each`.
- [ ] CI cosmetics: the Lint job step in `.github/workflows/ci.yml` is still named "Run ESLint"; rename to "Run Oxlint".

Proposal from the weekly security update (2026-12-05):
- [ ] Audit exception deepmerge GHSA-gcqx-w48m-w2h4: the advisory was withdrawn upstream on 2026-11-16 (OSV `withdrawn`), so neither `npm audit` nor osv-scanner reports it any more while deepmerge 4.3.1 is still installed. Peter's call: remove the entry from `audit-exceptions.json` (the gate stays green either way).
