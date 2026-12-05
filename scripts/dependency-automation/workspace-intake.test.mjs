import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";
import { parse, stringify } from "yaml";
import { expectedPolicy } from "./workspace-policy.mjs";
import {
  verifyCanonicalIntake,
  verifyCompleteRegistryCoverage,
} from "./workspace-facts.mjs";
import { verifyWorkspaceTransition } from "./check-workspace-intake.mjs";
import { satisfies, validRange } from "./registry-range.mjs";

const read = (path) => readFileSync(resolve(path), "utf8");
function input() {
  const old = verifyCanonicalIntake({ read }).facts;
  const inputs = [
    ...expectedPolicy.manifests,
    "pnpm-workspace.yaml",
    "pnpm-lock.yaml",
  ];
  const before = Object.fromEntries(inputs.map((p) => [p, read(p)]));
  const documents = Object.fromEntries(
    expectedPolicy.chapters.map((p) => [p, read(p)]),
  );
  return {
    old,
    facts: structuredClone(old),
    before,
    files: structuredClone(before),
    documents,
    baseDocuments: structuredClone(documents),
    changedFiles: [],
  };
}
describe("complete first-party workspace admission", () => {
  it("checks real source coordinates and every active importer", () => {
    expect(verifyCanonicalIntake({ read }).chapters).toBe(3);
    expect(() => verifyCompleteRegistryCoverage(read)).not.toThrow();
    expect(expectedPolicy.dependencies).toHaveLength(10);
    expect(expectedPolicy.manifests).toContain("packages/input/package.json");
  });
  it("proves the original Core-only policy left registry dependencies uncovered", () => {
    const legacy = JSON.parse(read("scripts/fixtures/core-intake-policy.json"));
    expect(() =>
      verifyCompleteRegistryCoverage(read, {
        dependencies: [legacy.dependency],
        manifests: ["package.json"],
      }),
    ).toThrow(/uncovered first-party/);
  });
  it("requires source review when an active manifest adds an uncovered first-party dependency", () => {
    const manifest = JSON.parse(read("package.json"));
    manifest.devDependencies["@lapismd/new-library"] = "^1.0.0";
    expect(() =>
      verifyCompleteRegistryCoverage((p) =>
        p === "package.json" ? JSON.stringify(manifest) : read(p),
      ),
    ).toThrow(/uncovered first-party/);
  });
  it("preserves same-version registry metadata even with forged matching facts", () => {
    const d = input(),
      lock = parse(d.files["pnpm-lock.yaml"]);
    const name = "@lapismd/design-core",
      fact = d.facts.manifests["package.json"].devDependencies[name];
    fact.integrity = "sha512-" + "a".repeat(86) + "==";
    lock.packages[`${name}@${fact.version}`].resolution.integrity =
      fact.integrity;
    d.files["pnpm-lock.yaml"] = stringify(lock);
    expect(() => verifyWorkspaceTransition(d)).toThrow(/Immutable first-party/);
  });
  it("preserves public peer contracts during a dependency patch", () => {
    const d = input(),
      manifest = JSON.parse(d.files["package.json"]);
    manifest.peerDependencies["@lapis-notes/api"] = "^1.0.0";
    d.files["package.json"] = JSON.stringify(manifest);
    d.facts.manifests["package.json"].peerDependencies[
      "@lapis-notes/api"
    ].range = "^1.0.0";
    expect(() => verifyWorkspaceTransition(d)).toThrow(/public peer contract/);
  });
  function patch() {
    const d = input(),
      name = "@lapismd/spec-validator";
    const fact = d.facts.manifests["package.json"].devDependencies[name];
    const previous = fact.version,
      target = previous.replace(/\d+$/, (n) => String(Number(n) + 1));
    const manifest = JSON.parse(d.files["package.json"]);
    fact.declared = fact.range = `^${target}`;
    fact.version = target;
    fact.integrity = "sha512-" + "a".repeat(86) + "==";
    manifest.devDependencies[name] = fact.declared;
    d.files["package.json"] = JSON.stringify(manifest);
    const lock = parse(d.files["pnpm-lock.yaml"]);
    lock.importers["."].devDependencies[name] = {
      specifier: fact.declared,
      version: target,
    };
    const row = lock.packages[`${name}@${previous}`];
    delete lock.packages[`${name}@${previous}`];
    lock.packages[`${name}@${target}`] = {
      ...row,
      resolution: { integrity: fact.integrity },
    };
    for (const key of Object.keys(lock.snapshots))
      if (
        key === `${name}@${previous}` ||
        key.startsWith(`${name}@${previous}(`)
      ) {
        lock.snapshots[
          key.replace(`${name}@${previous}`, `${name}@${target}`)
        ] = lock.snapshots[key];
        delete lock.snapshots[key];
      }
    d.files["pnpm-lock.yaml"] = stringify(lock);
    d.changedFiles = [
      "package.json",
      "pnpm-lock.yaml",
      ...expectedPolicy.chapters,
    ];
    return d;
  }
  it("independently accepts a forward tooling patch without changing peers", () => {
    expect(() => verifyWorkspaceTransition(patch())).not.toThrow();
  });
  for (const [name, mutate] of [
    [
      "unrelated source edits",
      (d) => d.changedFiles.push("src/lib/product.ts"),
    ],
    [
      "authored chapter edits",
      (d) => (d.documents[expectedPolicy.chapters[0]] += "\nManual repair\n"),
    ],
    [
      "unrelated lock settings",
      (d) => (d.files["pnpm-lock.yaml"] += "\nunrelatedSetting: changed\n"),
    ],
  ])
    it(`rejects ${name} in an otherwise compatible patch`, () => {
      const d = patch();
      mutate(d);
      expect(() => verifyWorkspaceTransition(d)).toThrow();
    });
  it("checks the supported stable range grammar and fails closed on unknown syntax", () => {
    expect(satisfies("0.13.7", "^0.9.0 || ^0.13.0")).toBe(true);
    expect(satisfies("0.14.0", "^0.13.0")).toBe(false);
    expect(satisfies("0.0.6", "^0.0.5")).toBe(false);
    expect(satisfies("1.2.4", "~1.2.3")).toBe(true);
    expect(satisfies("1.3.0", "~1.2.3")).toBe(false);
    expect(validRange("workspace:*")).toBe(false);
    expect(validRange(">=1.0.0")).toBe(false);
  });
});
