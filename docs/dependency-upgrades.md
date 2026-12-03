# Deferred dependency upgrades

## TypeScript 6 — PR #57

Defer the isolated 5.8.3 → 6.0.3 update. CI run `46074458806` fails both
quality and the clean packed consumer:

- TS5101: the inherited `baseUrl` configuration is deprecated in TypeScript 6.
- TS2882: the stylesheet side-effect import has no declaration in the clean
  consumer under the new compiler defaults.

Keep the current `~5.8.3` cohort. Revisit as a compiler migration that removes
the deprecated configuration, validates the public CSS import contract and
runs quality, package consumption, unit and Storybook acceptance together.
Do not hide these failures with `ignoreDeprecations` or an ambient consumer
shim. Closing the isolated updater PR does not qualify TypeScript 6 support.
