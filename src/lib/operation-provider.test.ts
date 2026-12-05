import { expect, it } from "vitest";
import { run } from "./operation-provider";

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
