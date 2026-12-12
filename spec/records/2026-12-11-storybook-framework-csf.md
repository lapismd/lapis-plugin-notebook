# Framework-owned Svelte CSF migration

Notebook PR72 failed quality, units, static Storybook and all3 interaction
shards at SB_SVELTE_CSF_PRESET_0001. Storybook11 includes Svelte CSF and rejects
the separately installed/registered addon. Local unit discovery reproduced the
same startup error before migration.

The catalog now imports defineMeta from the public Svelte-Vite framework and
removes the retired addon. The compiler moves to the supported5.9 line because
the framework requires TypeScript5.9 or newer; TypeScript6 remains deferred.
Story identities, assertions, component roots and fatal diagnostics are retained.

The source parity regression failed1 of17 before its framework-factory repair.
The repair recognizes only the named public factory and preserves all existing
rendered-root and fixture-boundary checks. Full quality, units, package,
interaction/accessibility, static and packed-consumer qualification remain gates.
No visual baseline is changed.
