import { isDeepStrictEqual as equal } from "node:util";
import { isMap, isSeq, parse, parseDocument } from "yaml";

/** Historical malformed locks can qualify only an identical semantic repair.
 * Candidate locks always use the strict parser; divergent duplicates reject.
 */
export function identicalLockRepair(bytes, candidate) {
  try {
    parse(bytes);
    return bytes;
  } catch (error) {
    if (error.code !== "DUPLICATE_KEY") throw error;
  }
  const document = parseDocument(bytes, { uniqueKeys: false });
  if (document.errors.length) throw document.errors[0];
  let removed = 0;
  function visit(node, scope = []) {
    if (isSeq(node)) {
      for (const child of node.items) visit(child, scope);
      return;
    }
    if (!isMap(node)) return;
    const seen = new Map(),
      retained = [];
    for (const pair of node.items) {
      const name = String(pair.key?.value);
      if (seen.has(name)) {
        if (
          scope.length !== 1 ||
          !["packages", "snapshots"].includes(scope[0]) ||
          !equal(seen.get(name)?.toJSON(), pair.value?.toJSON())
        )
          throw Error("Conflicting or unsupported duplicate lock entry");
        removed++;
      } else {
        seen.set(name, pair.value);
        retained.push(pair);
        visit(pair.value, [...scope, name]);
      }
    }
    node.items = retained;
  }
  visit(document.contents);
  if (!removed || !equal(document.toJSON(), parse(candidate)))
    throw Error("Duplicate repair changes the dependency graph");
  return candidate;
}
