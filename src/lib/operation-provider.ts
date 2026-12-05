import { isNotebookFilePath } from "./notebook-path";
import { parseNotebookDocument } from "./parse/parse-notebook-document";
import { buildNotebookGraph } from "./runtime/notebook-graph";
import { getNotebookCellSourceHash } from "./runtime/notebook-source-hash";

type Input =
  | { operation: "list"; source: { paths: string[] } }
  | {
      operation: "inspect";
      input: { cell_id?: string };
      source: SavedSource;
    }
  | {
      operation: "outputs";
      input: { cell_id: string };
      source: SavedSource & { saved?: SavedOutput };
    };

interface SavedSource {
  path: string;
  version: string;
  text: string;
}

interface SavedOutput {
  updated_at: number;
  mtime_matches: boolean;
  source_hashes: Record<string, string>;
  state: string;
  outputs: unknown[];
}

export function run(context: Input) {
  if (context.operation === "list") {
    return { paths: context.source.paths.filter(isNotebookFilePath) };
  }
  const { source, input } = context;
  const document = parseNotebookDocument(source.text, {
    sourcePath: source.path,
  });
  if (!document.enabled) throw new Error("Expected a saved notebook");
  if (context.operation === "outputs") {
    const cellId = context.input.cell_id;
    const saved = document.cells.some((cell) => cell.id === cellId)
      ? context.source.saved
      : undefined;
    const current =
      saved?.mtime_matches &&
      saved.state === "completed" &&
      document.cells.every(
        (cell) =>
          saved.source_hashes[cell.id] === getNotebookCellSourceHash(cell),
      );
    return {
      path: source.path,
      revision: source.version,
      cell_id: cellId,
      freshness: saved ? (current ? "current" : "stale") : "missing",
      outputs: saved?.outputs ?? [],
      ...(saved && { captured_at: saved.updated_at, state: saved.state }),
    };
  }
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
