# Notebook

## 0.3.1

### Patch Changes

- 3e6a5fc: Use the supported TypeScript 5.9 compiler in Notebook bundles and migrate the catalog to Storybook's framework-owned Svelte CSF while retaining the existing execution and public package contracts.

## 0.3.0

### Minor Changes

- b70b47f: Contribute signed read-only operations to list notebooks and inspect saved cells and dependencies without executing them.

### Patch Changes

- 30639bc: Package the Notebook agent skill for discovery and installation from the enabled vault plugin.
- a90102e: Expose saved cell outputs and their freshness through the signed Notebook
  operation catalog on compatible hosts.

## 0.2.4

### Patch Changes

- cb79a6a: Refresh first-party Lapis dependencies to the published versions recorded in this pull request.

## 0.2.3

### Patch Changes

- 7887742: Refresh first-party Lapis dependencies and the compatible editor, Storybook, build, and CI dependency cohort.

## 0.2.2

### Patch Changes

- ad70d2c: Publish signed installable archives and governed plugin screenshots through the automatic Changesets release and registry submission pipelines.

## 0.2.1

- Add signed installable archives and automatic registry submission after an approved release.
- Add governed light/dark screenshots for analysis and interactive inputs.
- Update development capture and validation tooling to patched releases.

## 0.2.0

- Render notebook tables with the shared CanvasTable and FilterBuilder surfaces.
- Consume the released Lapis host cohort and preserve typed table interactions.

## 0.1.0

- Publish executable Markdown notebooks with reactive cells, rich outputs, live inputs and saved-result embeds.
