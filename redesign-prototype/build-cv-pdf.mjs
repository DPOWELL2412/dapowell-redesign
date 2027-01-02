import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const source = pathToFileURL(path.join(root, "cv-print.html")).href;
const output = path.join(root, "cv.pdf");
const chrome = process.env.CHROME_PATH || "google-chrome";

const result = spawnSync(chrome, [
  "--headless=new",
  "--disable-gpu",
  "--no-sandbox",
  "--no-pdf-header-footer",
  "--virtual-time-budget=4000",
  `--print-to-pdf=${output}`,
  source,
], { stdio: "inherit", timeout: 20000 });

if (result.status !== 0) process.exit(result.status ?? 1);
console.log(output);
