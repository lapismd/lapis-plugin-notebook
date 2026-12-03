import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { validateCiResults } from "./aggregate-ci.mjs";

const workflow = parse(
  readFileSync(new URL("../.github/workflows/ci.yml", import.meta.url), "utf8"),
);
const workspace = parse(
  readFileSync(new URL("../pnpm-workspace.yaml", import.meta.url), "utf8"),
);
const npmrc = readFileSync(new URL("../.npmrc", import.meta.url), "utf8");
const lockfile = readFileSync(
  new URL("../pnpm-lock.yaml", import.meta.url),
  "utf8",
);
describe("Notebook CI gates", () => {
  it("does not gzip the complete static catalog just to report sizes", () => {
    const config = readFileSync(
      new URL("../.storybook/main.ts", import.meta.url),
      "utf8",
    );
    expect(config).toMatch(/reportCompressedSize:\s*false/);
  });
  it("keeps automated updates on the registry-pure lock graph", () => {
    expect(npmrc).toMatch(/^ignore-pnpmfile=true\s*$/m);
    expect(lockfile).not.toContain("pnpmfileChecksum:");
    expect(lockfile).not.toMatch(
      /(?:@lapis-notes|@lapismd)\/[\w-]+:\s*\n\s+specifier: file:/,
    );
  });
  it("limits the dependency release-age bypass to first-party packages", () => {
    expect(workspace.minimumReleaseAge).toBeUndefined();
    expect(workspace.minimumReleaseAgeExclude).toEqual([
      "@lapis-notes/*",
      "@lapismd/*",
    ]);
  });
  it("shares the immutable local Docker base", () => {
    const pin = JSON.parse(
      readFileSync(new URL("../.ci/images.json", import.meta.url), "utf8"),
    ).base;
    const recipe = readFileSync(
      new URL("./validation/Dockerfile", import.meta.url),
      "utf8",
    );
    expect(pin.digest).toMatch(/^sha256:[a-f0-9]{64}$/);
    expect(recipe).toContain(`FROM ${pin.image}@${pin.digest}\n`);
  });
  it("uses the standard public runner CPUs within bounded containers", () => {
    for (const job of Object.values(workflow.jobs)) {
      if (!job.container) continue;
      expect(job["runs-on"]).toBe("ubuntu-latest");
      expect(job.container.options).toContain("--cpus=4");
      expect(job.container.options).toContain("--memory=7g");
      expect(job.container.options).toContain("--shm-size=2g");
    }
  });
  it("aggregates every lane, even when prerequisites fail or cancel", () => {
    expect(workflow.jobs.validate.if).toBe("always()");
    expect([...workflow.jobs.validate.needs].sort()).toEqual(
      Object.keys(workflow.jobs)
        .filter(
          (name) =>
            ![
              "validate",
              "release-plan",
              "publish",
              "notify-dependencies",
            ].includes(name),
        )
        .sort(),
    );
    expect(workflow.jobs.validate.steps.at(-1).env.CI_JOB_RESULTS).toBe(
      "${{ toJSON(needs) }}",
    );
    expect(() =>
      validateCiResults({
        quality: { result: "success" },
        unit: { result: "success" },
      }),
    ).not.toThrow();
    for (const result of ["failure", "cancelled", "skipped", undefined]) {
      expect(() =>
        validateCiResults({ quality: { result: "success" }, unit: { result } }),
      ).toThrow("unit");
    }
    expect(() => validateCiResults({})).toThrow();
  });
  it("keeps all validation lanes and runs the complete browser partition in parallel", () => {
    for (const name of [
      "quality",
      "unit",
      "package",
      "storybook-static",
      "storybook-interaction",
    ]) {
      expect(workflow.jobs[name].needs).toEqual(["image-pin", "build-cache"]);
      expect(workflow.jobs[name].container.options).toContain("--cap-drop=ALL");
    }
    const browser = workflow.jobs["storybook-interaction"];
    expect(browser.strategy["fail-fast"]).toBe(false);
    expect(browser.strategy.matrix.shard).toEqual([1, 2, 3]);
    expect(browser.steps.at(-1).run).toBe(
      "pnpm test:storybook -- --shard=${{ matrix.shard }}/3",
    );
    for (const job of Object.values(workflow.jobs))
      if (job.container)
        expect(JSON.stringify(job)).not.toContain("actions/setup-node");
  });
});
