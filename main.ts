// One-Shot TypeScript Prompt Formula — make.fun entry (fresh rewrite)
// A tiny Node 22 program with no dependencies. It writes one reusable
// prompt formula to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt),
// the text a developer pastes into an AI coding agent so it ships a clean
// TypeScript app in one pass: role, hard constraints, validation at the
// boundary, explicit errors, tests, and a proof loop with named gates.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "You are the staff TypeScript engineer on call. Ship {{PROJECT}} on {{STACK}} in a single pass. Ground rules: strict mode stays on; type everything — `any`, `as`, ts-ignore and untyped catch blocks are banned. Treat every caller as hostile: validate all input at the edge with zod-style schemas. Every failure path is explicit — no empty catch, no silent fallback, no swallowed promise rejection. Each feature ships with a vitest test, happy path and unhappy path both. Ship only with proof: `tsc --noEmit`, `eslint .`, `vitest run` — all three green, zero errors, zero warnings — plus the command output and the one manual check you ran in the live app. A failing gate gets fixed at its cause, never relaxed. {{SCOPE}} defines what to build; {{NON_GOALS}} defines what to leave out.";

function checkFormula(text: string): void {
  const len = text.length;
  if (text.trim().length === 0) {
    throw new Error("formula must not be only whitespace");
  }
  if (len < 1 || len > 1000) {
    throw new Error(`formula must be 1-1000 characters, got ${len}`);
  }
  // The formula only adapts to a new project if all four slots survive.
  for (const slot of ["{{PROJECT}}", "{{STACK}}", "{{SCOPE}}", "{{NON_GOALS}}"]) {
    if (!text.includes(slot)) {
      throw new Error(`formula is missing placeholder ${slot}`);
    }
  }
}

function main(): void {
  checkFormula(FORMULA);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, FORMULA, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== FORMULA) {
    throw new Error("entry.txt does not match the formula");
  }
  console.log(`wrote ${outPath} (${FORMULA.length} characters)`);
}

main();
