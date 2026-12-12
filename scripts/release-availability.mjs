import {
  registryVersion,
  verifyPublishedArtifact,
} from "./release-candidate.mjs";

/** Registry staging is bounded; only a fully verified immutable artifact qualifies. */
export async function awaitPublishedArtifact(
  candidate,
  {
    fetchImpl = fetch,
    pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
    attempts = 240,
    interval = 5000,
    timeout = 20 * 60 * 1000,
    now = Date.now,
  } = {},
) {
  const deadline = now() + timeout;
  const boundedFetch = (url, options = {}) => {
    const remaining = deadline - now();
    if (remaining <= 0)
      throw Error("npm registry propagation deadline exceeded");
    return fetchImpl(url, {
      ...options,
      signal: AbortSignal.timeout(remaining),
    });
  };
  for (let attempt = 0; attempt < attempts && now() < deadline; attempt += 1) {
    const metadata = await registryVersion(candidate.version, boundedFetch);
    if (metadata) {
      const response = await boundedFetch(metadata.dist.tarball);
      if (response.status !== 404) {
        if (!response.ok)
          throw Error(`npm archive request failed: ${response.status}`);
        const bytes = Buffer.from(await response.arrayBuffer());
        verifyPublishedArtifact(candidate, metadata, bytes);
        return { metadata, bytes };
      }
    }
    if (attempt + 1 < attempts)
      await pause(Math.max(0, Math.min(interval, deadline - now())));
  }
  throw Error(
    "Published npm version is not downloadable within the bounded registry propagation budget",
  );
}

/** An uncertain publish is never replayed; exact verification decides the result. */
export async function publishWithVerification(publishArtifact, verifyArtifact) {
  let publicationError;
  try {
    await publishArtifact();
  } catch (error) {
    publicationError = error;
    console.warn(
      "npm publish did not complete cleanly; verifying the exact immutable candidate before any further action.",
    );
  }
  try {
    return await verifyArtifact();
  } catch (error) {
    if (!publicationError) throw error;
    throw new AggregateError(
      [publicationError, error],
      "npm publication outcome could not be verified; do not replay the write",
    );
  }
}
