// PostToolUse hook: type-check web/ after an Edit/Write touches a TypeScript file there.
//
// Exit code 2 is what shows the output to Claude; any other failure code is
// dropped without Claude seeing it. Silent when the types are fine, and when
// web/node_modules is missing, because then every reported error is a false one.
// Reads tool_input JSON from stdin (no jq dependency).

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const MAX_LINES = 30;

/** The web/ folder that holds this file, or null. Works from any folder or git worktree. */
function findWebDir(file) {
  let dir = path.dirname(file);
  while (dir !== path.dirname(dir)) {
    if (path.basename(dir) === "web" && fs.existsSync(path.join(dir, "tsconfig.json"))) return dir;
    dir = path.dirname(dir);
  }
  return null;
}

let buf = "";
process.stdin.on("data", (c) => (buf += c));
process.stdin.on("end", () => {
  let filePath = "";
  try {
    filePath = JSON.parse(buf)?.tool_input?.file_path || "";
  } catch {
    return;
  }
  if (!/\.(ts|tsx|mts)$/.test(filePath)) return;

  const webDir = findWebDir(path.resolve(filePath));
  if (!webDir) return;
  const tsc = path.join(webDir, "node_modules", "typescript", "bin", "tsc");
  if (!fs.existsSync(tsc)) return;

  const run = spawnSync(process.execPath, [tsc, "--noEmit"], { cwd: webDir, encoding: "utf8" });
  if (run.status === 0) return;

  const lines = `${run.stdout || ""}${run.stderr || ""}`.trim().split(/\r?\n/);
  const more = lines.length > MAX_LINES ? `\n…and ${lines.length - MAX_LINES} more lines` : "";
  console.error(`Type errors in web/ (npx tsc --noEmit):\n${lines.slice(0, MAX_LINES).join("\n")}${more}`);
  process.exitCode = 2;
});
