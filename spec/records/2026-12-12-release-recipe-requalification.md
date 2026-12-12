# Source-qualified release recipe inputs

PR 80's hosted quality job rejected the changed release entry point with
`Version recipe source bytes changed; requalify in its owning source`.
The exact pinned shared guard reproduces that failure locally. No bypass is
added: the source qualification refreshes the release entry point and also
binds its imported bounded availability owner. A release-pipeline regression
requires the exact recipe file set and compares every hash to actual bytes;
it fails before the qualification refresh and passes afterward.

The exact pinned Node 24 guard now accepts the candidate source. The full real
`node scripts/release.mjs version` recipe runs in an isolated complete source
copy with a patch Changeset. It runs real Changesets and the real pnpm lock-only
command, synchronizes root package, runtime manifest and canonical version to
0.3.2, consumes the Changeset and preserves every private package manifest.
The owning checkout remains at the released 0.3.1; this fixture is not a release.

All 21 focused pipeline, release and availability cases pass. Complete script
and specification qualification is retained separately. Initial aggregate
validation caught chapter growth past the existing 32768-byte bound; the new
normative sentence is compacted within that bound without raising the limit.

After compaction, all 150 script tests pass serially with existing deadlines,
and the canonical specification/ownership/routing lanes pass through the
explicit native diagnosis override. The pinned guard is unchanged. Hosted
quality must qualify the final pushed head before merge.
