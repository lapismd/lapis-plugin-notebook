import { readFileSync, lstatSync, realpathSync } from "node:fs";
import { resolve } from "node:path";
import { isDeepStrictEqual as equal } from "node:util";
import { expectedPolicy } from "./workspace-policy.mjs";
import {
  policyPath,
  verifyCanonicalIntake,
  verifyCompleteRegistryCoverage,
} from "./workspace-facts.mjs";
import { sourceIntakeReader } from "./source-intake-reader.mjs";
import {
  verifyCatalogTransition,
  verifyImmutablePackages,
} from "./workspace-catalog.mjs";
import { forwardPatch, narrowsRange } from "./registry-range.mjs";

const fail = (reason) => {
  throw Error(`Notebook workspace intake: ${reason}`);
};
export function verifyWorkspaceTransition({
  before,
  files,
  old,
  facts,
  changedFiles,
  baseDocuments,
  documents,
}) {
  const policy = expectedPolicy;
  verifyImmutablePackages(policy, before, files, old, facts);
  if (equal(old, facts)) return;
  const allowed = new Set([
    ...policy.manifests,
    "pnpm-lock.yaml",
    "pnpm-workspace.yaml",
    ...policy.chapters,
  ]);
  // Runtime publication intent stays separate; development patches need no release.
  if (changedFiles.some((p) => !allowed.has(p)))
    fail("unexpected source scope");
  const strip = (manifest) => {
    const result = structuredClone(manifest);
    for (const type of [
      "dependencies",
      "devDependencies",
      "optionalDependencies",
    ])
      for (const name of policy.dependencies)
        if (Object.hasOwn(result[type] ?? {}, name))
          result[type][name] = "<selected>";
    return result;
  };
  for (const path of policy.manifests) {
    if (!equal(strip(JSON.parse(before[path])), strip(JSON.parse(files[path]))))
      fail("unrelated manifest or public peer contract changed");
    if (
      !equal(
        Object.keys(old.manifests[path]).sort(),
        Object.keys(facts.manifests[path]).sort(),
      )
    )
      fail("selected dependency groups changed");
    for (const [type, group] of Object.entries(old.manifests[path])) {
      if (
        !equal(
          Object.keys(group).sort(),
          Object.keys(facts.manifests[path][type] ?? {}).sort(),
        )
      )
        fail("selected dependency scope changed");
      for (const [name, previous] of Object.entries(group)) {
        const next = facts.manifests[path][type]?.[name];
        if (
          !next ||
          (previous.version && !forwardPatch(previous.version, next.version)) ||
          !narrowsRange(previous.declared, next.declared)
        )
          fail("only compatible forward patch intake is supported");
      }
    }
  }
  verifyCatalogTransition(policy, before, files, old, facts);
  const outside = (text) => {
    const start = `<!-- dependency-intake:${policy.slot}:start -->`,
      end = `<!-- dependency-intake:${policy.slot}:end -->`;
    if (text.split(start).length !== 2 || text.split(end).length !== 2)
      fail("ambiguous source slot");
    return (
      text.slice(0, text.indexOf(start)) +
      text.slice(text.indexOf(end) + end.length)
    );
  };
  for (const path of policy.chapters)
    if (outside(baseDocuments[path]) !== outside(documents[path]))
      fail("manual canonical prose changed");
}

export function checkWorkspaceIntake(
  root = process.cwd(),
  sourceReader = sourceIntakeReader,
) {
  const read = (path) => {
    const target = resolve(root, path);
    if (realpathSync(target) !== target || !lstatSync(target).isFile())
      fail("non-regular source input");
    return readFileSync(target, "utf8");
  };
  const result = verifyCanonicalIntake({ read });
  verifyCompleteRegistryCoverage(read);
  const previous = sourceReader(root);
  const inputs = [
    ...expectedPolicy.manifests,
    "pnpm-workspace.yaml",
    "pnpm-lock.yaml",
  ];
  const before = Object.fromEntries(
    inputs.map((path) => [path, previous(path)]),
  );
  const files = Object.fromEntries(inputs.map((path) => [path, read(path)]));
  if (previous(policyPath) !== read(policyPath)) {
    if (!equal(before, files))
      fail(
        "source policy migration must preserve the existing dependency graph",
      );
    return result;
  }
  const baseline = verifyCanonicalIntake({ read: previous });
  verifyWorkspaceTransition({
    before,
    files,
    old: baseline.facts,
    facts: result.facts,
    changedFiles: previous.changedFiles(),
    baseDocuments: Object.fromEntries(
      expectedPolicy.chapters.map((path) => [path, previous(path)]),
    ),
    documents: Object.fromEntries(
      expectedPolicy.chapters.map((path) => [path, read(path)]),
    ),
  });
  return result;
}
