import { createRequire } from "module";
import fs from "fs";
import path from "path";

// Borrow puppeteer from the sibling ai7 project so we don't reinstall Chromium.
const require = createRequire(
  "C:/Users/hi/OneDrive/Desktop/ai7 web project/package.json",
);
const puppeteer = require("puppeteer");

const url = process.argv[2] || "http://localhost:3000";
const label = process.argv[3] || "";
const fullPage = process.argv.includes("--full");
const outputDir = "./temporary screenshots";

if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

const existing = fs.readdirSync(outputDir).filter((f) => f.endsWith(".png"));
const numbers = existing
  .map((f) => parseInt(f.match(/screenshot-(\d+)/)?.[1] || "0"))
  .filter((n) => !isNaN(n));
const nextNum = numbers.length ? Math.max(...numbers) + 1 : 1;
const filename = label
  ? `screenshot-${nextNum}-${label}.png`
  : `screenshot-${nextNum}.png`;
const outputPath = path.join(outputDir, filename);

const browser = await puppeteer.launch({
  headless: "new",
  args: [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--ignore-gpu-blocklist",
    "--enable-webgl",
  ],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
await new Promise((r) => setTimeout(r, 3500)); // let 3D + reveals settle

await page.screenshot({ path: outputPath, fullPage });
console.log("Saved", outputPath);
await browser.close();
