import { expect, it } from "vitest";
import { identicalLockRepair } from "./identical-lock-repair.mjs";

const row = "  example@1.0.0:\n    resolution: {integrity: unchanged}\n";
const good = "packages:\n" + row;
it("accepts only a strict candidate with the identical duplicate graph", () => {
  expect(identicalLockRepair("packages:\n" + row + row, good)).toBe(good);
});
it("rejects conflicting duplicate values", () => {
  expect(() =>
    identicalLockRepair(
      "packages:\n" + row + row.replace("unchanged", "changed"),
      good,
    ),
  ).toThrow(/Conflicting/);
});
it("rejects graph changes during duplicate repair", () => {
  expect(() =>
    identicalLockRepair(
      "packages:\n" + row + row,
      good.replace("unchanged", "changed"),
    ),
  ).toThrow(/changes the dependency graph/);
});
it("keeps candidate duplicate parsing strict and never admits duplicate settings", () => {
  expect(() =>
    identicalLockRepair("packages:\n" + row + row, "packages:\n" + row + row),
  ).toThrow();
  expect(() =>
    identicalLockRepair("settings: one\nsettings: one\n", "settings: one\n"),
  ).toThrow(/unsupported duplicate/);
});
