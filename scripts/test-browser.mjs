import assert from "node:assert/strict";
import { createServer } from "node:http";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import puppeteer from "puppeteer-core";

const root = path.resolve(import.meta.dirname, "..");
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8"
};

async function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    process.env.CHROME_BIN,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  ].filter(Boolean);

  for (const candidate of candidates) {
    try {
      await access(candidate);
      return candidate;
    } catch {
      // Try the next standard Chrome location.
    }
  }

  throw new Error("Chrome was not found. Set CHROME_PATH to its executable.");
}

const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname);
    const requested = pathname === "/" ? "/test/fixtures/compiler-bridge.html" : pathname;
    const file = path.resolve(root, `.${requested}`);

    if (!file.startsWith(`${root}${path.sep}`)) {
      response.writeHead(403).end("Forbidden");
      return;
    }

    const contents = await readFile(file);
    response.writeHead(200, {
      "content-type": mimeTypes[path.extname(file)] || "application/octet-stream",
      "cache-control": "no-store"
    });
    response.end(contents);
  } catch {
    response.writeHead(404).end("Not found");
  }
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const address = server.address();
const browser = await puppeteer.launch({
  executablePath: await findChrome(),
  headless: true,
  args: [
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    `--disable-extensions-except=${root}`,
    `--load-extension=${root}`
  ]
});

try {
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().startsWith("Failed to load resource:")) {
      errors.push(message.text());
    }
  });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    const expectedVirtualImport = /\/tailwindcss\/(?:theme|utilities)\.css$/.test(response.url());
    if (response.status() >= 400 && !expectedVirtualImport) {
      errors.push(`${response.status()} ${response.url()}`);
    }
  });

  await page.goto(`http://127.0.0.1:${address.port}/test/fixtures/compiler-bridge.html`, { waitUntil: "load" });
  await page.waitForSelector("body[data-ready='true']", { timeout: 10_000 });

  const css = await page.$eval("#result", (element) => element.textContent);
  assert.match(css, /\[data-tailwind-inspector-lab-target='active'\]\.p-4/);
  assert.match(css, /hover\\:bg-red-500/);
  assert.match(css, /md\\:grid-cols-3/);
  assert.match(css, /translate-x-1\\\/2/);
  assert.match(css, /width: 321px/);
  assert.deepEqual(errors, [], `Browser console errors:\n${errors.join("\n")}`);

  console.log("Chrome compiler bridge test passed.");
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
