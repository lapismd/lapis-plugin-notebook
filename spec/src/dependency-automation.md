# Dependency automation

LPN-SPEC-025 admits compatible registry patches across all active first-party
importers. Workspace links and repository-owned packages remain outside registry
preparation. Public peer contracts, frozen installation, audits and normal CI
remain independent gates. Historical Core-only fixtures retain their original
policy and complete negative regressions.

<!-- dependency-intake:framework-registry:start -->

Dependency versions and integrity are verified from manifests and lockfiles.
Routine version updates do not require changes to this specification contract.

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
