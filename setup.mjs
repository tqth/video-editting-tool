#!/usr/bin/env node
// Cài gói cho cả hai engine. Dùng: npm run setup [-- voice] [-- music]
import { spawnSync, execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const win = process.platform === "win32";
const tiers = process.argv.slice(2);
const bad = tiers.filter((t) => !["voice", "music"].includes(t));
if (bad.length) { console.error(`Không hiểu: ${bad.join(" ")}. Chỉ nhận: voice, music`); process.exit(1); }

function run(title, cmd, args, opts = {}) {
  console.log(`\n== ${title}`);
  const r = spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit", ...opts });
  if (r.error || r.status !== 0) { console.error(`✗ ${title}: ${r.error?.message || `mã lỗi ${r.status}`}`); process.exit(1); }
}

// Trên Windows, `sh` thường không có trong PATH của PowerShell, còn `bash` có thể là WSL: tìm đúng Git Bash.
function findSh() {
  if (!win) return "sh";
  try {
    let dir = execFileSync("git", ["--exec-path"], { encoding: "utf8" }).trim();
    for (let i = 0; i < 5; i++, dir = path.dirname(dir)) {
      const p = path.join(dir, "bin", "bash.exe");
      if (fs.existsSync(p) && fs.existsSync(path.join(dir, "usr", "bin"))) return p;
    }
  } catch {}
  console.error("✗ Không tìm thấy Git Bash. Cài Git for Windows: https://git-scm.com/download/win");
  process.exit(1);
}

run("explainer-video: gói Node", "npm", ["install", "--no-audit", "--no-fund"], { cwd: path.join(ROOT, "explainer-video"), shell: win });
run("lemo-opuscar: Node, trình duyệt headless, Python .venv", findSh(), ["plugin/skills/lemo-opuscar/scripts/setup.sh", "deps", ...tiers], { cwd: path.join(ROOT, "lemo-opuscar") });
console.log("\n✓ Xong.");
