import { readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { parse, stringify } from "yaml";
import { expectedPolicy } from "./workspace-policy.mjs";
import { verifyCanonicalIntake } from "./workspace-facts.mjs";
const contract =
  "Dependency versions and integrity are verified from manifests and lockfiles.\nRoutine version updates do not require changes to this specification contract.";
const read = (path) => {
  const source = readFileSync(path, "utf8");
  if (!expectedPolicy.chapters.includes(path)) return source;
  const start = `<!-- dependency-intake:${expectedPolicy.slot}:start -->`,
    end = `<!-- dependency-intake:${expectedPolicy.slot}:end -->`;
  return (
    source.slice(0, source.indexOf(start) + start.length) +
    "\n\n" +
    contract +
    "\n\n" +
    source.slice(source.indexOf(end))
  );
};
describe("dependency contracts without canonical version churn", () => {
  it("accepts reviewed contract-only slots while checking current registry coordinates", () => {
    expect(verifyCanonicalIntake({ read }).chapters).toBe(
      expectedPolicy.chapters.length,
    );
  });
  it("reads a version bump from manifests and lockfiles with identical specification bytes", () => {
    const manifest = JSON.parse(read("package.json")),
      lock = parse(read("pnpm-lock.yaml"));
    const name = "@lapismd/spec-validator",
      previous = lock.importers["."].devDependencies[name].version,
      next = "0.2.99";
    manifest.devDependencies[name] = "^" + next;
    lock.importers["."].devDependencies[name] = {
      specifier: "^" + next,
      version: next,
    };
    lock.packages[`${name}@${next}`] = structuredClone(
      lock.packages[`${name}@${previous}`],
    );
    const candidate = (path) =>
      path === "package.json"
        ? JSON.stringify(manifest)
        : path === "pnpm-lock.yaml"
          ? stringify(lock)
          : read(path);
    expect(
      verifyCanonicalIntake({ read: candidate }).facts.manifests["package.json"]
        .devDependencies[name].version,
    ).toBe(next);
    delete lock.packages[`${name}@${next}`].resolution.integrity;
    expect(() => verifyCanonicalIntake({ read: candidate })).toThrow(
      /registry coordinates disagree/,
    );
  });
  it("rejects arbitrary content in a contract-only slot", () => {
    expect(() =>
      verifyCanonicalIntake({
        read: (path) =>
          read(path).replace(contract, contract + "\nUnreviewed text."),
      }),
    ).toThrow(/facts|slot/);
  });
});
