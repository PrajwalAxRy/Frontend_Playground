// serve.mjs — Starts the Next.js dev server on port 3000
import { spawn } from "child_process";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectDir = join(__dirname, "listinglens");

const child = spawn("npx", ["next", "dev", "--port", "3000"], {
  cwd: projectDir,
  stdio: "inherit",
  shell: true,
});

child.on("error", (err) => {
  console.error("Failed to start dev server:", err);
  process.exit(1);
});

child.on("close", (code) => {
  process.exit(code ?? 0);
});
