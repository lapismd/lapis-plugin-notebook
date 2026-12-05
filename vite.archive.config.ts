import { defineConfig } from "vite";
import { notebookPackagesPlugin } from "./scripts/vite-notebook-packages";

export default defineConfig({
  publicDir: false,
  plugins: [
    notebookPackagesPlugin(),
    {
      name: "self-contained-notebook-read-module",
      generateBundle(_, bundle) {
        const outputs = Object.values(bundle);
        const chunk = outputs[0];
        if (
          outputs.length !== 1 ||
          chunk?.type !== "chunk" ||
          chunk.imports.length ||
          chunk.dynamicImports.length
        ) {
          throw new Error(
            "Notebook archive operations must bundle into one self-contained module",
          );
        }
      },
    },
  ],
  build: {
    target: "es2022",
    outDir: "dist/native",
    emptyOutDir: false,
    lib: {
      entry: "src/lib/operation-provider.ts",
      formats: ["es"],
      fileName: () => "notebook-operations.mjs",
    },
  },
});
