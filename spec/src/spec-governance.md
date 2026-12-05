# Specification Governance

The Notebook release includes its declared agent skill in the npm artifact
and signed registry payload. The registry reproduction test compares the
packaged skill bytes with the owning source.

<!-- dependency-automation-policy -->

Dependency update PRs from the trusted LapisMD App, Dependabot or Renovate MAY skip specification checks using the PR author rather than the rerun actor. Functional checks remain required. The shared `lapismd/dependency-automation` coordinator proposes published first-party npm updates with Changeset release intent where required; it does not merge, publish, sign or deploy. This CI policy changes no runtime or public contract in this chapter.

Prepack builds the complete npm runtime, declaration and stylesheet entries;
the private type staging tree is never published. Registry Rollup declaration
tooling remains development-only. The package boundary audit rejects private
support-package imports, and bundle emission audits shared import declarations.

The clean package consumer gives only its production Vite build child a 4 GiB
Node old-space budget within the hosted 7 GiB container. An inherited 2 GiB
Node cap must not reduce that build budget. Other Node options and the parent,
development server and browser budgets remain unchanged.

The hosted static Storybook build MUST cap Node old-space at 5 GiB inside
the existing 7 GiB job container, leaving room for native buffers and build
workers. The previous 6 GiB heap was killed with exit 137 while rendering
chunks; this budget correction preserves complete catalog contents and gates.
Static catalog builds MUST disable Vite's compressed-size reporting. Computing
gzip sizes for the complete catalog exhausted the 5 GiB heap in PR #55;
this reporting-only omission preserves emitted assets and all acceptance lanes.

The reconciled maintenance cohort uses Storybook `10.6.8` and
`@fontsource-variable/source-code-pro@5.3.1`. The root package and lockfile
changes remain development inputs, with no runtime or public contract change.
TypeScript 6 is deferred as recorded in `docs/dependency-upgrades.md`;
compiler and clean-consumer failures remain migration gates.

Notebook's CI and catalog workflows use `actions/checkout@v7`; catalog Node
setup uses `actions/setup-node@v7`. The Node 24 CI container, frozen installs,
parallel stages, Turbo caching and blocking aggregate remain governed by
LPN-SPEC-021. Containers use four standard public-runner CPUs, bounded to
7 GiB memory and 2 GiB shared memory. Browser assertions and 60-second test
timeouts remain unchanged. Both open action updates are consolidated into
one dependency PR.

Tracked dependencies use registry Design Core `0.9.0` and Mira `0.1.3`, with
the published Lapis host cohort at `@lapis-notes/api@0.2.4`,
`@lapis-notes/ui@0.1.6`, `@lapis-notes/workspace@0.3.2`,
`@lapis-notes/file-explorer@0.2.1`, `@lapis-notes/markdown@0.2.1`, and
`@lapis-notes/search@0.1.4`. Explicit temporary source acceptance follows
LPN-SPEC-014 with verified sibling archives in isolated worker installations;
publication and consumer adoption remain separate gates. Source ownership and
public contracts remain unchanged. Shared specification tooling resolves the
Deno-free `@lapismd/spec-validator@0.2.1` from npm; QMD-backed specification
search uses the spec-validator-pinned system `qmd` binary (LPN-SPEC-020).

The validator doctor patch retains normal specification validation and the
intentional Docker-routing script aliases. Version preparation keeps Node
24.15.0, pnpm 10.32.1, Changesets 3 and the existing source-owned
`node scripts/release.mjs version` command. Its full recipe and root/runtime/
canonical version outputs require separate qualification before a shared guard
can be adopted. This development-only preparation creates no package release.

The obsolete `GHSA-gcqx-w48m-w2h4` audit ignore is removed after GitHub withdrew
that advisory on November 16, 2026. Every other finding remains visible and
blocking; no replacement exception or dependency override is introduced.

The same development-only intake refreshes the existing MCP SDK's compatible
Hono lock entries to `hono@4.13.19` and `@hono/node-server@2.1.8`. The normal
recursive pnpm update also selects Babel runtime 7.29.14 within its existing
range. No host/API/SDK manifest range changes. The original six MODERATE and
one LOW development findings become zero; the production audit remains clean.

The Storybook catalog declares `@observablehq/plot@0.6.17`, `d3@7.9.0` and
`htl@0.3.1` as development dependencies, matching the private stdlib's existing
versions. Their bare import IDs are explicitly prebundled so Plot's transitive
CommonJS modules receive Vite interop before the System Guide executes. This
catalog setup preserves lazy runtime imports and registry-only lock resolution;
it does not add a new runtime library or change a published host contract.

| ID           | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| LPN-SPEC-023 | registry distribution MUST prepare deterministic ESM installable archives from the exact admitted stable release commit, retain the source runtime ID, and sign only inside the protected `registry-production` environment with the app's pinned Ed25519 release key. It MUST verify the actual published archive, checksum, coordinates and resolved tag before dispatching `plugin_release`; retained assets MUST supply their original signed source commit. Publishing MUST preserve immutable versions and every existing npm approval/provenance gate. A manual dry run MUST prepare and verify without signing, upload or dispatch. Workflow code MUST come from current main, and tagged source MUST be merged into main with successful aggregate CI. registry source metadata MUST live at the repository root and declare fixed real WorkspaceShell stories under `Plugins/Notebook/Registry Screenshots`. Captures MUST preserve declared order, alt text and public App ownership, use 1200x800 at 2x in light/dark, and generate preview/full/light/dark cards using the pinned shared compositor and bundled Inter. Capture MUST NOT create or approve Visual Delta baselines. Vendored distribution modules MUST remain byte-identical to their recorded upstream commit and SHA-256; generic fixes belong upstream first. Signing/publication are reviewed native CI exceptions so private keys never enter Docker or source builds. |

## Automatic package releases

| ID           | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LPN-SPEC-024 | When `LAPIS_DEPENDENCY_VERSION_PR_ENABLED=true`, main pushes with actual release/dependency rewrite intent MUST automatically open or update a Changesets version PR for the public root package. Version PR writes MUST use a short-lived App token scoped to this repository with Contents and Pull requests write so generated PRs start functional CI without manual token-workflow approval. Missing activation credentials MUST fail closed. Private support packages MUST remain unpublished and unversioned. Versioning MUST synchronize package.json, manifest.json and the canonical release-version declaration; specification validation MUST read the current package version. Merging the version PR MUST run every existing blocking CI lane, qualify an npm tarball from that exact source with frozen registry-only dependencies, then request maintainer approval in main-only npm-production. Pending changesets and already-published versions MUST skip publication. Publishing MUST use npm trusted publishing with provenance, verify the actual downloadable bytes and a clean frozen consumer, preserve immutable npm versions/tags/assets, and create the matching stable GitHub release only after verification. Main release runs MUST NOT cancel an in-flight approved publication. Successful verified npm publication MUST notify the dependency coordinator separately from publication; notification failure MUST NOT republish packages. CI completion MUST continue into the separate protected registry submission flow. Versioning and release orchestration MAY use reviewed native CI exceptions; source checks and artifact preparation MUST retain the governed validation worker. |

The pinned Changesets Action v2 invocation MUST pass the short-lived App token
through its `github-token` input, use the v2 hyphenated input names, and retain
GitHub API writes with `push-with-git-cli: false`. The removed v1 aliases and
environment-only token configuration MUST fail the release-pipeline regression.

The source-qualified Node 24 guard MUST validate exact Changesets, package
manager, formatter-absence and imported recipe inputs before App minting.
Its actual release-plan detection MUST skip both writer token minting and the
Changesets action when empty maintenance notes create no release/dependency
rewrite intent; unknown input or planner drift MUST fail closed.

The trusted dependency-bot specification exemption is limited to candidate PR
qualification. It does not waive default-branch canonical ownership: after a
sequence of exempt protected updates, the combined main result MUST reconcile
every mapped chapter before main is considered green. The current maintenance
cohort changes the root package/lock inputs and the reviewed workspace-policy
digest, so `spec/src/plugins/notebook/index.md` and this governance chapter are
both required. A bare rerun or an unrelated canonical edit is not a valid
repair for a missing mapped chapter.

## Requirements

The complete input catalog consumes registry `mrmime@^2.0.1` in the private
input package for vault MIME inference and accept matching. It is inlined in
the plugin bundle; manifests and lockfiles remain registry portable. Source
qualification may retain the documented verified host archives under LPN-SPEC-014.

| ID           | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LPN-SPEC-001 | `spec/src` MUST remain the canonical standalone specification and MUST build with mdBook.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| LPN-SPEC-002 | Protected package, manifest, source, sub-package, Storybook, validation, and CI changes MUST update an owning canonical chapter in the same Jujutsu change. A trusted dependency-bot PR MAY defer that chapter through the documented candidate exemption, but the combined default-branch result MUST reconcile every mapped chapter before main qualifies. Host plugin-class registration is specified in LN-NB-002 and does not move governance ownership.                                                                                                                                                                                                                                                                                                                                                                                  |
| LPN-SPEC-003 | Every normative requirement ID MUST be unique and MUST have exactly one verification row with concrete evidence.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| LPN-SPEC-004 | Published package manifests MUST use portable semver ranges and MUST NOT contain `workspace:`, `link:`, `file:`, or machine-specific dependency paths. Registry packages MAY be added when the notebook document model, render layer, or runtime needs them. DuckDB-WASM execution MUST pin `@duckdb/duckdb-wasm` exactly so engine behavior cannot drift independently from its compatibility tests.                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| LPN-SPEC-025 | Core development patch intake MUST carry exact registry facts in both owned canonical slots, and an ordinary offline functional check MUST verify the actual candidate, source opt-in and bounded catalog scope while preserving main spec-first and every existing gate.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| LPN-SPEC-026 | Successful owned CI, Pages and version workflow completion MUST notify the dependency coordinator through its pinned trusted verifier. The default-branch caller MUST retain read-only workflow permissions, execute no candidate code and exclude self-triggers. Completion hints MUST NOT qualify CI or grant merge, publication or dependency-write authority.                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| LPN-SPEC-027 | Ordinary PR and main quality checks MUST validate the same pinned reviewed version-input guard outside bot specification exemptions. They MUST use the source-owned qualification file without a conditional bot bypass.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| LPN-SPEC-005 | Published LapisMD dependencies MUST resolve through npm semver ranges. Local package source or artifacts MAY replace matching install dependencies through `.pnpmfile.cjs` only when those paths exist; absent local paths and CI MUST retain registry resolution. External repositories MUST NOT become workspace members or mutate dependency `node_modules`. Workspace overrides MUST pin the CodeMirror and Lezer packages used by Storybook shell hosts and MUST converge the published API peer graph (`@lapismd/design-core`, `@lapismd/mira`, `@lapis-notes/ui`) onto one instance so typecheck and runtime observe a single kernel. When dependency automation applies a minimum release age, only the coordinated `@lapismd/*` and `@lapis-notes/*` scopes MAY bypass it; third-party packages MUST retain the updater's quarantine. |
| LPN-SPEC-006 | Package Storybook MUST expose checkout-owned `storybook`, `storybook:stop`, and `storybook:restart` commands. They MUST default to port 7040, honour `.env.storybook.local`, reuse one supervisor per checkout, refuse to replace a listener owned by another checkout, apply exactly one Svelte transform pipeline to package and linked-source modules in both the dev server and browser-test project, and synchronously apply the selected preview theme before story play functions run.                                                                                                                                                                                                                                                                                                                                                  |
| LPN-SPEC-007 | Tracked agent guidance MUST require explicit or context-owned App access, restrict `globalThis.app`, and require the package ownership audit for App-related changes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| LPN-SPEC-008 | Repository validation MUST reject story titles outside the `Plugins/Notebook/*` taxonomy.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| LPN-SPEC-009 | Repository validation MUST compare every SUMMARY chapter with an exact metadata-only Storybook mirror and MUST keep those mirrors as Storybook's first section in SUMMARY order.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| LPN-SPEC-011 | Tracked agent guidance MUST require preserving unrelated work, committing every independently verified change with Jujutsu without waiting for another request, and using a PR-quality message that explains what changed, why it changed, and which validation passed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| LPN-SPEC-012 | Every executable Storybook family MUST declare application, component, integration or prototype coverage. The guard MUST follow its selected CSF-Svelte render path through actual imports. Application coverage MUST reach exactly one public WorkspaceShell; focused component coverage MUST identify the real rendered subject. Missing or stale declarations, unused imports, replacement roots and private production presentation overrides MUST fail checks.                                                                                                                                                                                                                                                                                                                                                                            |
| LPN-SPEC-013 | Portable root validation commands MUST default to the fail-closed Docker runner and be registered in the lane inventory. Every other root script MUST match an explicitly reviewed native development or bootstrap exception. Docker errors MUST NOT trigger a host fallback. Intentional native diagnosis MUST require an explicit runtime override.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| LPN-SPEC-014 | Local Docker validation MUST transfer the exact tracked Jujutsu revision and ancestry without ignored local state, host dependency/source mounts or a Docker socket. Registry installs MUST be frozen. Explicit temporary archive acceptance MUST verify package identity and checksum, restore tracked manifests and lockfiles before checks, and record archive provenance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| LPN-SPEC-015 | The Docker image MUST pin base and toolchain identities and install Chromium matching the locked Playwright version. Default browser acceptance MUST use sequential bounded shards and one worker, clamping the shard count to the discovered story-file count so a catalog smaller than the shard bound runs one unsharded batch. Explicit file, test-name and shard arguments MUST remain literal and MUST NOT be silently expanded into unrelated cases.                                                                                                                                                                                                                                                                                                                                                                                    |
| LPN-SPEC-016 | Synthetic story controls MUST use the visible padded dotted FixtureControls boundary. Application fixtures MUST use overlay placement outside production geometry; focused component stories MAY use inline placement. The boundary MUST NOT conceal production roots or dynamic component replacement. Functional acceptance MUST verify the visible boundary in an affected story.                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| LPN-SPEC-017 | Every local Docker worker MUST have finite CPU, memory and shared-memory limits and a per-checkout lease. Reports MUST retain source, image, tool, argument and outcome identities with available outputs and combined logs. Cleanup MUST collect reports before deleting stopped owned runs and MUST NOT prune global data or delete another checkout's containers.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| LPN-SPEC-018 | Browser acceptance MUST fail on Svelte runtime diagnostics from console warnings or errors, including mount, interaction and teardown, and on caught runtime story extraction/mount errors that would leave empty passing cases. The guard MUST install before story hooks, retain original diagnostic stacks until post-test and post-file assertions without interrupting framework cleanup, and preserve console output without suppression or allowlisting.                                                                                                                                                                                                                                                                                                                                                                                |
| LPN-SPEC-019 | The classified validation:all command MUST execute the existing check, unit test, build, publint, clean public-package consumers, static Storybook, complete catalog and specification lanes sequentially within one Docker snapshot and dependency installation. It MUST preserve first-failure propagation, refuse aggregate selectors and retain every individual command and exact target.                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| LPN-SPEC-020 | Specification discovery MUST be QMD-backed: a tracked `.qmd/index.yml` collection over `spec/src`, root `spec:index` and `spec:search` tasks kept as reviewed native development exceptions out of Docker lanes and CI, and `spec-validator doctor` verifying collection config, system binary, and native index health. Search MAY degrade to the printed `rg` fallback only when QMD is unavailable.                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| LPN-SPEC-021 | Hosted CI MUST use a digest-pinned job container, frozen registry installation, parallel quality, unit, package, static-catalog and complete browser-shard jobs, and an always-running aggregate that fails on any failed, cancelled or skipped prerequisite. Turbo MUST cache root build/check/test tasks including private support-package sources, restore `dist` for consumers, sign remote artifacts when credentials are available, and execute normally with the GitHub Actions task-cache fallback when they are absent. Specification checks and browser interaction/accessibility MUST execute independently of task-cache hits.                                                                                                                                                                                                     |

Aggregate validation shares the outer worker's single lease, exact snapshot and
installation. Inner gates use the native execution port inside that worker;
they MUST NOT create nested workers or silently omit a gate. Reports retain the
actual installed pnpm graph separately from the tracked registry lock.

Specification discovery runs host-local: `pnpm spec:search -- "<topic>"`
queries the tracked `lapis-plugin-notebook-spec` QMD collection over
`spec/src` through the system `qmd` binary that spec-validator pins, and
`pnpm spec:index` rebuilds the local index after chapter edits. Both root
scripts are reviewed native development exceptions in the routing audit and
MUST NOT enter Docker lanes or CI. `spec-validator doctor` reports the
collection config, binary, and native-index health; agents prefer `spec:search`
over raw `rg` scans of `spec/src` and run `doctor` after tooling updates.

GitHub Actions mirrors the local gates in separate jobs. `image-pin` resolves
`.ci/images.json` to the same immutable Lapis CI base used by the local Docker
recipe. `build-cache` builds the package and audits its bundle, then quality,
unit tests, package lint, static Storybook and three interaction/accessibility
shards run in parallel. Jobs run as the checkout uid (1001), with writable temporary tool/browser
caches, init, dropped capabilities, finite resource limits and the explicit
native execution port inside that container, avoiding
nested Docker builds and repeated worker installations. Quality selects the
exact CI Jujutsu revision with full ancestry for uncached specification gates.
The stable `Validation lanes` aggregate runs even after prerequisite failure
and requires every job to succeed; skipped or cancelled jobs cannot pass it.

The composite setup caches the actual container pnpm store and `.turbo/cache`
with OS, architecture, image and lockfile identities. The build job primes
Turbo results for downstream jobs; job-specific save keys preserve quality and
unit results too. Root tasks hash private `packages/**` sources and restore
`dist/**` outputs. Remote cache uses the same `TURBO_API`, `TURBO_TEAM`,
`TURBO_TOKEN` and `TURBO_REMOTE_CACHE_SIGNATURE_KEY` settings as Lapis Plugins,
with signature verification enabled. Missing remote configuration retains
normal execution and the GitHub task cache. Run summaries report actual local
and remote hits. Specification checks, smoke tests and browser acceptance are
never skipped by Turbo. Chromium resolves through the locked browser provider,
with a separate image/lock-keyed browser installation cache.

`publish-storybook-pages.yml` builds the static catalog from `main` with a
frozen registry install whose pnpm hooks stay disabled
(`--frozen-lockfile --ignore-pnpmfile`, matching registry resolution per
LPN-SPEC-005), and deploys it to GitHub Pages as a publication pipeline outside
the validation lanes. Its Node/pnpm bootstrap and cache remain appropriate
because this publication job installs on the runner itself.
Dependabot maintains registry currency with weekly grouped pull requests
for the npm and GitHub Actions ecosystems; the exact `@duckdb/duckdb-wasm`
engine pin is excluded from automated updates because LPN-SPEC-004 keeps
engine bumps owned by the ported compatibility tests.
Grouped bot updates that introduce a local `pnpmfileChecksum` MUST be
consolidated through the registry-pure lockfile workflow before merge. The
consolidated dependency change may also carry the reviewed GitHub Actions and
Changesets action updates, but it retains the existing protected release and
short-lived credential boundaries. Repository npm configuration disables the
local pnpm hook by default so automated updaters produce that registry-pure
lockfile directly; local sibling-source acceptance explicitly opts the hook
back in without writing the tracked lockfile.

`spec-first` maps notebook document model, parser, and file-identity sources to
[Documents](plugins/notebook/documents.md); execution, commands, settings, and
private `packages/*` support-package sources to
[Runtime](plugins/notebook/runtime.md). Leftover package, manifest, plugin,
sub-package contract, and Storybook sources stay on
[Notebook](plugins/notebook/index.md).

Private sub-package specifiers resolve from TypeScript source through
`scripts/vite-notebook-packages.ts` (shared by the Vitest projects and the
Storybook Vite pipeline) plus matching tsconfig paths, keeping the published
root manifest free of `workspace:` dependencies per LN-NB-006. The
`build:bundle` lane compiles `src/bundle-entry.ts` into `dist/main.mjs` and
`dist/app.css` with the sub-packages inlined, copies the pinned DuckDB-WASM
engine assets into `dist/duckdb/`, mirrors `manifest.json` into `dist/`, and
runs `scripts/check-bundle-exclusions.mjs`, which fails on forbidden private
surfaces, missing inlining, missing externalization of host-shared modules,
missing engine assets, or a missing workspace runtime entry and
`network.connect` permission.

The six private support packages ported from the legacy notebook
(`notebook-core`, `notebook-stdlib`, `notebook-input`, `notebook-duckdb`,
`notebook-duckdb-assets`, `notebook-worker`) remain unpublished workspace
members. Their host-neutrality boundaries are specified in
[Runtime](plugins/notebook/runtime.md); a future native services crate needs
its own specification and lane intake before it lands. The root manifest peers `@lapismd/mira`
for the dependencies snippet's public `miraClassHighlighter` (token colors
scope to Mira's code-editor surface). `notebook-input`
peers onto `@lapismd/design-core` (its lazy UI runtime mounts Design Core
input/slider/switch/textarea primitives); support packages MUST NOT peer
onto retired legacy UI surfaces.

Every executable story file MUST stay registered in
`stories/catalog/story-parity.json` with its family kind; the four notebook
families are the App-backed shell acceptance and the three six-placement
panel suites, all recorded as `application` coverage of the public
WorkspaceShell. The tracked lockfile MUST be regenerated without local pnpm hooks
(`pnpm install --lockfile-only --ignore-pnpmfile`) so it stays registry-pure
and matches the Docker workers' frozen `--ignore-pnpmfile` installation;
local development then relinks sibling sources with
`pnpm install --lockfile=false --ignore-pnpmfile=false`. A lockfile carrying pnpmfile checksums or
sibling `file:` specifiers fails the worker install fail-closed.

## Shared-table review worker

| ID           | Requirement                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LPN-SPEC-022 | Registered focused table and Docker Storybook review lanes MUST reuse fingerprinted tools, exact Jujutsu source snapshots, verified archives, bounded resources and owned leases/reports. The review endpoint MUST bind loopback, support remote forwarding and terminate owned workers safely. No host fallback, source/node_modules/secret/socket mounts or diagnostic suppression is permitted. |

LPN-SPEC-022 review workers now project verified archive overrides over existing worker-only pins, restore tracked package/workspace/lock inputs, retain actual installed graphs, and expose only a checkout-owned loopback endpoint. Exact focused receipts remain separate from full qualification.

LPN-SPEC-022 packed-consumer qualification MUST revalidate candidate archive identities and checksums inside the isolated worker, retain registry-portable tracked inputs, and verify strict public types plus cold development/production App boot and teardown. The generated consumer MUST own App creation in a mounted Svelte lifecycle and retain fatal runtime diagnostics through unmount.

LPN-SPEC-022 the isolated-worker marker alone MUST NOT request candidate archive
projection. A local snapshot worker MUST explicitly supply its verified inventory
directory through `LAPIS_NOTEBOOK_VALIDATION_INPUT`. A hosted CI job with no
archive input MUST use registry packages. When input is explicitly supplied, a
missing or malformed inventory, invalid path, identity mismatch or checksum
mismatch MUST remain fatal; absence of a requested inventory is not a registry
fallback. Tracked manifests and locks remain unchanged in both modes.

Registry onboarding updates Storybook to 10.6.5, Vitest to 4.1.12, Vite to 6.4.5,
Sharp to 0.35.5, and transitive KaTeX to >=0.18.2 to repair the executed audit.
On 1 November 2026 the user approved the same narrow Tasks exception for
`deepmerge@4.3.1` / GHSA-gcqx-w48m-w2h4, which has no patched release and is
consumed by the development Vite Svelte plugin. Its inputs are repository-owned
configuration rather than untrusted application data. Remove the exception when
a patched upstream version exists; every other full/production audit finding
remains fatal. No runtime or browser diagnostic is suppressed.

The Mira 0.2 development-catalog intake retains the released Core 0.13.2
cohort, normal registry resolution and existing Notebook runtime contracts.
Public API admission, App ownership and all functional release gates remain
unchanged; dependency proposals still require mapped canonical evidence on main.

The Core 0.13.2 patch intake advances the development dependency and shared
registry override together. Qualification uses the exact Core update PR 30 check matrix. The public
peer range and all runtime, accessibility and release gates remain
unchanged.

The frozen catalog development graph resolves registry Visual Delta `0.1.5`.
This tooling intake keeps Notebook `0.2.4` runtime contracts, dependency audit
gates, comparison-only visual review and explicit baseline approval unchanged.

The historical Core 0.13.3 intake updates the exact development dependency,
registry override and frozen lock together while retaining public peer support.
Its canonical evidence belongs in this chapter and the Notebook index under
LPN-SPEC-002, including when a trusted dependency PR skipped specification
checks: main still runs the complete specification and functional gates.

## Bounded Core development intake

Notebook opts into source-owned canonical preparation for a forward patch of
its Core development dependency and existing matching registry override.
The coordinator updates only the managed factual slots in this chapter and the
Notebook index, after validating the exact admitted source and mechanical lock
closure. Product code, public peer support, other package identities and release
authority remain outside that profile. Unknown policy, stale/manual slot edits,
ambiguous markers and unexpected changes require source review.

`check:dependency-intake` is an ordinary portable functional lane in `check`;
it verifies actual catalog inputs and both managed slots outside bot-exempt
specification commands. It uses only installed source tools and local history,
with no network/bootstrap or copied shared renderer. Main spec-first and all
existing functional, audit, packaging, signing and publication gates remain.

The independent catalog comparison retains readable peer-context edges,
including alternative contexts of the same package/version. Only selected Core
identities and opaque pnpm context labels are normalized; ambiguous opaque
associations require review rather than collapsing multiple graph variants.

<!-- dependency-intake:core-development:start -->

```json
{
  "schemaVersion": 1,
  "kind": "development-dependency-intake",
  "dependency": "@lapismd/design-core",
  "version": "0.13.7",
  "peer": "^0.9.0 || ^0.10.0 || ^0.13.0",
  "integrity": "sha512-oJXRalyUybTYYK1wJG++zaEQk2GoRgt4GubMKXmQaSSBTH5senGHxT3dBlvMnKAH0MzpMhlRcDMhCtTGvjPZ0w==",
  "importers": {
    ".": {
      "specifier": "0.13.7",
      "version": "0.13.7(svelte@5.56.10)(tailwindcss@4.1.12)"
    }
  },
  "policySha256": "548b0f7c7c4c02f2eac7dd4df5b3e8cec6c1c5cfe276fae752de9f3202e3979d"
}
```

<!-- dependency-intake:core-development:end -->

## Verified dependency completion

Notebook is the selected adoption pilot. The source-owned
`dependency-completed.yml` caller observes only CI, Storybook Pages and Version
packages, and delegates to one immutable coordinator revision. Its exact source
workflow IDs are owned by coordinator policy. Existing App credentials are reused
only by the trusted verifier; no local step, candidate artifact/cache or new
publication permission enters the caller. Failed or stale runs do not dispatch.
Current-head functional checks, canonical intake, ownership and release gates
remain independent of a completion hint.

## Reviewed development version inputs

LPN-SPEC-024 opts into the shared guard's source-reviewed Core development data
policy: stable0.13 patches from the reviewed minimum0.13.4, with exact manifest,
installed package and one direct override agreement. Only that override value
is normalized; every other workspace byte and both release helpers, config,
commands, runtime/CLI and formatter checks remain bound. Forward-only update
admission and complete functional/audit/canonical gates remain independent.
The unchanged recipe is qualified at Core0.13.5 in an isolated, fresh frozen
fixture; its historical note creates no production release intent. LPN-SPEC-027
runs the same pinned guard in quality CI before a dependency PR can merge, as
well as before the main version writer obtains its App token.

The installable build stages the single headless notebook read module and its catalog in the signed package.

Historical duplicate lock rows may be repaired only when package/snapshot
values are structurally identical and the strictly parsed candidate has the
exact same semantic graph. Conflicting duplicate values, duplicate settings,
other syntax errors and graph changes remain failures; candidate parsing stays
strict and no historical audit approval is renewed.
