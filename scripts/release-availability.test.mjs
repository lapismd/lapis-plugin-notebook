import { describe, it, expect, vi } from "vitest";
import { integrity, packageName } from "./release-candidate.mjs";
import {
  awaitPublishedArtifact,
  publishWithVerification,
} from "./release-availability.mjs";

const bytes = Buffer.from("exact immutable candidate");
const candidate = {
  name: packageName,
  version: "0.3.1",
  integrity: integrity(bytes),
};
const metadata = {
  ...candidate,
  dist: {
    integrity: candidate.integrity,
    tarball: "https://registry.npmjs.org/candidate.tgz",
    attestations: {
      provenance: { url: "https://registry.npmjs.org/provenance" },
    },
  },
};
const json = () => new Response(JSON.stringify(metadata));

describe("immutable npm staging and availability", () => {
  it("verifies metadata arriving after the former twelve-poll window", async () => {
    let calls = 0;
    const pause = vi.fn(async () => {});
    const fetchImpl = vi.fn(async (url) =>
      url === metadata.dist.tarball
        ? new Response(bytes)
        : ++calls <= 12
          ? new Response(null, { status: 404 })
          : json(),
    );
    expect(
      (await awaitPublishedArtifact(candidate, { fetchImpl, pause })).metadata,
    ).toEqual(metadata);
    expect(pause).toHaveBeenCalledTimes(12);
  });
  it("waits for a propagated archive and stops at the bounded final attempt", async () => {
    const pause = vi.fn(async () => {});
    let archives = 0;
    const fetchImpl = vi.fn(async (url) =>
      url === metadata.dist.tarball
        ? ++archives < 3
          ? new Response(null, { status: 404 })
          : new Response(bytes)
        : json(),
    );
    await expect(
      awaitPublishedArtifact(candidate, { fetchImpl, pause, attempts: 3 }),
    ).resolves.toHaveProperty("metadata", metadata);
    expect(pause).toHaveBeenCalledTimes(2);
    await expect(
      awaitPublishedArtifact(candidate, {
        fetchImpl: async () => new Response(null, { status: 404 }),
        pause,
        attempts: 3,
      }),
    ).rejects.toThrow("bounded registry propagation budget");
    expect(pause).toHaveBeenCalledTimes(4);
  });
  it("keeps an absolute deadline and abort signal on registry requests", async () => {
    let elapsed = 0;
    const fetchImpl = vi.fn(async (_url, options) => {
      expect(options.signal).toBeInstanceOf(AbortSignal);
      return new Response(null, { status: 404 });
    });
    await expect(
      awaitPublishedArtifact(candidate, {
        fetchImpl,
        now: () => elapsed,
        timeout: 5000,
        pause: async () => {
          elapsed = 5000;
        },
      }),
    ).rejects.toThrow("bounded registry propagation budget");
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });
  it("keeps metadata errors, altered artifacts and missing provenance fatal", async () => {
    const pause = vi.fn(async () => {});
    await expect(
      awaitPublishedArtifact(candidate, {
        fetchImpl: async () => new Response(null, { status: 401 }),
        pause,
      }),
    ).rejects.toThrow("metadata request failed: 401");
    await expect(
      awaitPublishedArtifact(candidate, {
        fetchImpl: async (url) =>
          url === metadata.dist.tarball ? new Response("changed") : json(),
        pause,
      }),
    ).rejects.toThrow();
    await expect(
      awaitPublishedArtifact(candidate, {
        fetchImpl: async (url) =>
          url === metadata.dist.tarball
            ? new Response(bytes)
            : new Response(
                JSON.stringify({
                  ...metadata,
                  dist: { ...metadata.dist, attestations: undefined },
                }),
              ),
        pause,
      }),
    ).rejects.toThrow();
    expect(pause).not.toHaveBeenCalled();
  });
  it("never replays a staged publish and still requires exact verification", async () => {
    const publish = vi.fn(async () => {
      throw Error("E409: previously staged version");
    });
    const verify = vi.fn(async () => "verified candidate");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      await expect(publishWithVerification(publish, verify)).resolves.toBe(
        "verified candidate",
      );
      expect(publish).toHaveBeenCalledTimes(1);
      expect(verify).toHaveBeenCalledTimes(1);
      await expect(
        publishWithVerification(publish, async () => {
          throw Error("candidate mismatch");
        }),
      ).rejects.toThrow("do not replay the write");
      expect(publish).toHaveBeenCalledTimes(2);
    } finally {
      vi.restoreAllMocks();
    }
  });
});
