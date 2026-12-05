import { expect, it } from "vitest";
import { run } from "./operation-provider";
import { parseNotebookDocument } from "./parse/parse-notebook-document";
import { getNotebookCellSourceHash } from "./runtime/notebook-source-hash";

it("lists saved notebook paths and inspects dependencies without running cells", () => {
  expect(
    run({
      operation: "list",
      source: { paths: ["Notes.md", "Analysis.notebook.md"] },
    }),
  ).toEqual({ paths: ["Analysis.notebook.md"] });
  expect(
    run({
      operation: "inspect",
      input: { cell_id: "second" },
      source: {
        path: "Analysis.notebook.md",
        version: "fixture",
        text: ':::cell{#first lang="js"}\nconst total = 41;\n:::\n\n:::cell{#second lang="js"}\nthrow new Error(String(total));\n:::\n',
      },
    }),
  ).toMatchObject({
    revision: "fixture",
    order: ["first", "second"],
    cells: [
      {
        id: "second",
        language: "js",
        dependencies: ["first"],
        source: "throw new Error(String(total));",
      },
    ],
  });
});

it("distinguishes missing and stale persisted output without evaluating cells", () => {
  const text =
    ':::cell{#first lang="js"}\nthrow new Error("never execute");\n:::\n';
  const context = {
    operation: "outputs" as const,
    input: { cell_id: "first" },
    source: { path: "Analysis.notebook.md", version: "fixture", text },
  };
  expect(run(context)).toEqual({
    path: "Analysis.notebook.md",
    revision: "fixture",
    cell_id: "first",
    freshness: "missing",
    outputs: [],
  });

  const [cell] = parseNotebookDocument(text, {
    sourcePath: context.source.path,
  }).cells;
  const saved = {
    updated_at: 123,
    mtime_matches: true,
    state: "completed",
    source_hashes: { first: getNotebookCellSourceHash(cell) },
    outputs: [{ kind: "text", value: "previous result" }],
  };
  expect(
    run({ ...context, source: { ...context.source, saved } }),
  ).toMatchObject({
    freshness: "current",
    captured_at: 123,
    outputs: saved.outputs,
  });
  const edited = text.replace("never execute", "new code");
  expect(
    run({ ...context, source: { ...context.source, text: edited, saved } }),
  ).toMatchObject({
    freshness: "stale",
    outputs: saved.outputs,
  });
});
