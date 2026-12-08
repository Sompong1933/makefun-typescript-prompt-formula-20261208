// One-Shot TypeScript Prompt Formula — make.fun entry
// Writes the reusable prompt formula to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, no dependencies. Deterministic:
// the same bytes on every run.
//
// The formula: a paste-ready brief that turns an AI coding agent into a
// senior TypeScript engineer for one sprint — role, non-negotiable
// engineering constraints (strict typing with no escape hatches, boundary
// validation, explicit error handling, tests), a verification loop with
// named gates and proof, and placeholders so the same text adapts to any
// project instead of being tied to one app.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "You are a senior TypeScript engineer. Build {{PROJECT}} on {{STACK}} in one pass. Non-negotiable: strict mode on; every value typed — no `any`, no `as` casts, no ts-ignore, no untyped catch. Validate all input at the boundary with zod-style schemas; never trust a caller. Handle every error explicitly: no silent catch, no empty fallback, no swallowed rejection. Cover every feature with a vitest test, including the unhappy path. Before you call it shipped, prove it: run `tsc --noEmit`, `eslint .`, and `vitest run` — all three must pass with zero errors and zero warnings. Report the commands, their outputs, and the one manual check you ran in the live app. If a gate fails, fix the cause, never loosen the gate. {{SCOPE}} sets the features; {{NON_GOALS}} sets what to skip.";

// Validate the gate before writing anything: 1-1000 UTF-8 characters,
// not only whitespace. The sealed scorer rejects anything outside this
// range, so the judge never sees an entry that fails it.
if (FORMULA.trim().length === 0) {
  throw new Error("formula must not be only whitespace");
}
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`formula must be 1-1000 characters, got ${FORMULA.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORMULA, "utf8");

// Read back and confirm the file holds exactly the formula.
const written = readFileSync(outPath, "utf8");
if (written !== FORMULA) {
  throw new Error("entry.txt does not match the formula");
}
console.log(`wrote ${outPath} (${FORMULA.length} characters)`);
