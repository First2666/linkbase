#!/usr/bin/env node
/**
 * Claude Code PreToolUse hook: blocks edits to protected environment files (.env, .env.local).
 *
 * How blocking works:
 * In Claude Code PreToolUse hooks, exiting with status code 2 tells Claude Code to
 * reject/block the pending tool call and feed stderr back to the model as the block reason.
 */

import path from "node:path";

const PROTECTED_FILES = new Set([".env", ".env.local"]);

let raw = "";
for await (const chunk of process.stdin) {
  raw += chunk;
}

if (!raw.trim()) {
  process.exit(0);
}

try {
  const payload = JSON.parse(raw);
  const input = payload?.tool_input ?? {};
  const targetPath = input.file_path ?? input.path ?? input.notebook_path ?? "";

  if (typeof targetPath === "string" && targetPath.length > 0) {
    const baseName = path.basename(targetPath).toLowerCase();
    if (PROTECTED_FILES.has(baseName)) {
      console.error(
        `Blocked: "${baseName}" is a protected environment file. Ask the user to edit it manually first.`
      );
      process.exit(2);
    }
  }
} catch {
  // Do not block unrelated tool calls if stdin cannot be parsed.
  process.exit(0);
}

process.exit(0);
