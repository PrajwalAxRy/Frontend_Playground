// screenshot.mjs — Takes a screenshot of a URL using Puppeteer
// Usage: node screenshot.mjs <url> [label]
import puppeteer from "puppeteer";
import { existsSync, mkdirSync, readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const screenshotDir = join(__dirname, "temporary screenshots");

if (!existsSync(screenshotDir)) {
  mkdirSync(screenshotDir, { recursive: true });
}

const url = process.argv[2] || "http://localhost:3000";
const label = process.argv[3] || "";

// Auto-increment screenshot number
const existing = readdirSync(screenshotDir).filter((f) =>
  f.startsWith("screenshot-")
);
const numbers = existing.map((f) => {
  const match = f.match(/screenshot-(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
});
const nextNum = numbers.length > 0 ? Math.max(...numbers) + 1 : 1;
const filename = label
  ? `screenshot-${nextNum}-${label}.png`
  : `screenshot-${nextNum}.png`;
const filepath = join(screenshotDir, filename);

async function takeScreenshot() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1176 });
  await page.goto(url, { waitUntil: "networkidle0", timeout: 30000 });
  await page.screenshot({ path: filepath, fullPage: false });
  await browser.close();
  console.log(`Screenshot saved: ${filepath}`);
}

takeScreenshot().catch((err) => {
  console.error("Screenshot failed:", err);
  process.exit(1);
});
