import { isNotebookFilePath } from "./notebook-path";
import { parseNotebookDocument } from "./parse/parse-notebook-document";
import { buildNotebookGraph } from "./runtime/notebook-graph";

type Input =
  | { operation: "list"; source: { paths: string[] } }
  | {
      operation: "inspect";
      input: { cell_id?: string };
      source: { path: string; version: string; text: string };
    };

export function run(context: Input) {
  if (context.operation === "list") {
    return { paths: context.source.paths.filter(isNotebookFilePath) };
  }
  const { source, input } = context;
  const document = parseNotebookDocument(source.text, {
    sourcePath: source.path,
  });
  if (!document.enabled) throw new Error("Expected a saved notebook");
  const graph = buildNotebookGraph(document);
  const cells = document.cells
    .filter((cell) => input.cell_id === undefined || input.cell_id === cell.id)
    .map((cell) => {
      const dependencies = graph.nodes.get(cell.id)?.dependencies ?? [];
      return {
        id: cell.id,
        language: cell.lang,
        range: cell.range,
        dependencies,
        ...(input.cell_id ? { source: cell.source } : {}),
      };
    });
  return {
    path: source.path,
    revision: source.version,
    cells,
    order: graph.order,
    cycles: graph.cycles,
    duplicate_definitions: Object.fromEntries(graph.duplicateDefinitions),
  };
}
