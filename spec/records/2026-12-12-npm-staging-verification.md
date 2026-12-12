# Immutable npm staging and availability

Notebook 0.3.1 qualified every main CI lane and npm accepted its trusted publish
from source96836004b2a696fb6eb548007c455316ef33cb9d. Verification failed after
its twelve five-second metadata polls. An unchanged retry received E409:
Cannot publish over previously staged version0.3.1. It did not establish a
verified public release. Both hosted attempts remain retained.

Registry availability now checks metadata and tarball404 responses within a
bounded240-attempt five-second polling window (under20minutes). A failed publish command leads
only to exact immutable artifact verification, never another write. Integrity,
coordinates, provenance, source approval, clean frozen consumer and stable
GitHub release gates are retained. Missing provenance or other HTTP failures
remain fatal. No product dependency, package version or runtime changes.

All14 focused release and availability tests pass, including an absolute
20-minute deadline and abort signals on registry requests. New cases cover visibility
beyond the old window, tarball staging, the exact final attempt, fatal auth and
artifact/provenance mismatch, one publish per attempt, and refusal to declare
success when an uncertain publish cannot be verified. All150 script tests pass serially, retaining existing deadlines. Initial wider
runs exposed two and then three five-second timeouts in unchanged canonical
intake fixtures; the unmodified baseline passes all15 cases and the final serial
candidate passes all150 cases. Formatter3.3.3 and specification validation pass.
The existing0.3.1 artifact subsequently became public and its unchanged third
hosted attempt verified it and created the stable GitHub release. Hosted checks
of this source repair remain required; that registry recovery does not qualify
or authorize a new package version.
