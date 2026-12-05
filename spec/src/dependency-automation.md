# Dependency automation

LPN-SPEC-025 admits compatible registry patches across all active first-party
importers. Workspace links and repository-owned packages remain outside registry
preparation. Public peer contracts, frozen installation, audits and normal CI
remain independent gates. Historical Core-only fixtures retain their original
policy and complete negative regressions.

<!-- dependency-intake:framework-registry:start -->

Current registry dependency coordinates; qualification remains separate.

<!-- prettier-ignore -->
| Manifest | Dependency | Range | Locked version |
| --- | --- | --- | --- |
| `package.json` (devDependencies) | `@lapis-notes/api` | `0.2.4` | `0.2.4` |
| `package.json` (devDependencies) | `@lapis-notes/file-explorer` | `0.2.1` | `0.2.1` |
| `package.json` (devDependencies) | `@lapis-notes/markdown` | `0.2.1` | `0.2.1` |
| `package.json` (devDependencies) | `@lapis-notes/search` | `0.1.4` | `0.1.4` |
| `package.json` (devDependencies) | `@lapis-notes/ui` | `0.1.6` | `0.1.6` |
| `package.json` (devDependencies) | `@lapis-notes/workspace` | `0.3.2` | `0.3.2` |
| `package.json` (devDependencies) | `@lapismd/design-core` | `0.13.7` | `0.13.7` |
| `package.json` (devDependencies) | `@lapismd/mira` | `0.2.0` | `0.2.0` |
| `package.json` (devDependencies) | `@lapismd/spec-validator` | `^0.2.1` | `0.2.1` |
| `package.json` (devDependencies) | `@lapismd/storybook-addon-visual-delta` | `0.1.5` | `0.1.5` |
| `package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.4` | Peer support |
| `package.json` (peerDependencies) | `@lapis-notes/markdown` | `^0.2.1` | Peer support |
| `package.json` (peerDependencies) | `@lapis-notes/ui` | `^0.1.6` | Peer support |
| `package.json` (peerDependencies) | `@lapismd/design-core` | `^0.9.0 \|\| ^0.10.0 \|\| ^0.13.0` | Peer support |
| `packages/input/package.json` (peerDependencies) | `@lapismd/design-core` | `^0.6.0 \|\| ^0.10.0 \|\| ^0.13.0` | Peer support |

Manifest, peer and integrity facts SHA256: `9b955f00a647c9368686e1455939401b91169c8ffb5df2a7969a5f904a93a310`.

<!-- dependency-intake:framework-registry:end -->

## Release workflow and historical qualification

Registry distribution is governed by LPN-SPEC-023. Root `registry.json` owns immutable source media references. The registry receiver opens a one-file submission PR; maintainers merge it into the queue and review the combined publication PR. Installable archives externalize only declared public host modules and bundle other dependencies. Existing npm releases without source metadata are not retrofitted; the next patch release onboards this plugin.

LPN-SPEC-024 adds automatic Changesets version PRs and approved, provenance-backed npm/GitHub publication. A patch Changeset collects registry onboarding and release automation into the next generated version. Private support packages stay at their existing versions and are bundled into the public root package. The first generated patch is 0.2.2 because main already contains the unpublished 0.2.1 preparation. Merging its version PR starts the existing CI lanes before npm-production approval; registry submission follows successful source publication.

The Node version-tooling preparation preserves LPN-SPEC-024, every private
support-package version, the public package/runtime identity and the canonical
version marker above. The root-only validator doctor patch and retirement of a
withdrawn advisory ignore add no runtime change or release intent. Actual
whole-recipe proof and final-head CI remain required before guard adoption;
Node CLI metadata alone does not qualify source-owned helpers.

The pinned shared guard now checks the qualified Node recipe and actual release
intent before minting version-writer authority. Empty maintenance notes skip
both the App and Changesets action. Hosted whole-recipe qualification preserves
runtime ID `lapis-notebook`, all six private manifests and the lock graph;
source evidence is in `spec/records/2026-11-17-version-runtime-guard.md`.

The maintenance catalog intake uses released Mira 0.2 alongside Core 0.13.2.
It changes no Notebook runtime ID, execution authority or persisted notebook
state contract. Complete package and catalog acceptance remain required.
