import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");
const requiredFiles = [
  "manifest.json",
  "devtools.html",
  "devtools.js",
  "panel.html",
  "panel.css",
  "panel.js",
  "compiler.html",
  "compiler.js",
  "package.json",
  "package-lock.json",
  "scripts/check-version.mjs",
  "scripts/package-extension.mjs",
  "scripts/sync-vendor.mjs",
  "scripts/test-browser.mjs",
  "test/fixtures/compiler-bridge.html",
  ".github/workflows/ci.yml",
  ".github/workflows/release.yml",
  ".github/workflows/codeql.yml",
  ".github/dependabot.yml",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "LICENSE",
  "PRIVACY.md",
  "vendor/tailwind-browser-4.3.1.js",
  "vendor/TAILWIND-LICENSE.txt",
  "icons/icon-16.png",
  "icons/icon-32.png",
  "icons/icon-48.png",
  "icons/icon-128.png"
];

const failures = [];

for (const file of requiredFiles) {
  try {
    const info = await stat(path.join(root, file));
    if (!info.isFile() || info.size === 0) failures.push(`${file} is empty or not a file`);
  } catch {
    failures.push(`${file} is missing`);
  }
}

let manifest;
try {
  manifest = JSON.parse(await readFile(path.join(root, "manifest.json"), "utf8"));
} catch (error) {
  failures.push(`manifest.json is invalid JSON: ${error.message}`);
}

if (manifest) {
  if (manifest.manifest_version !== 3) failures.push("manifest_version must be 3");
  if (!/^\d+\.\d+\.\d+(?:\.\d+)?$/.test(manifest.version || "")) {
    failures.push("manifest version must use Chrome's numeric dot notation");
  }
  if (manifest.permissions?.some((permission) => permission !== "clipboardWrite")) {
    failures.push("manifest contains an unexpected permission");
  }
  if (!manifest.content_security_policy?.extension_pages) {
    failures.push("manifest must define an extension page CSP");
  }
}

for (const file of ["devtools.js", "panel.js", "compiler.js"]) {
  try {
    const source = await readFile(path.join(root, file), "utf8");
    new vm.Script(source, { filename: file });
  } catch (error) {
    failures.push(`${file} failed syntax validation: ${error.message}`);
  }
}

for (const file of ["manifest.json", "devtools.html", "devtools.js", "panel.html", "panel.css", "panel.js", "compiler.html", "compiler.js"]) {
  const source = await readFile(path.join(root, file), "utf8");
  if (/https?:\/\//i.test(source)) failures.push(`${file} contains a remote URL`);
  if (/\b(?:eval|Function)\s*\(/.test(source) && file !== "panel.js") {
    failures.push(`${file} contains dynamic code execution`);
  }
}

const panelSource = await readFile(path.join(root, "panel.js"), "utf8");
if (/cdn\.tailwindcss|srcdoc|tailwind-inspector-lab-sandbox/i.test(panelSource)) {
  failures.push("panel.js contains the removed remote Tailwind sandbox");
}

const packageJson = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
if (packageJson.dependencies?.["@tailwindcss/browser"] !== "4.3.1") {
  failures.push("@tailwindcss/browser must be pinned to 4.3.1");
}
if (packageJson.devDependencies?.["puppeteer-core"] !== "24.15.0") {
  failures.push("puppeteer-core must be pinned to 24.15.0");
}
if (packageJson.devDependencies?.yazl !== "3.3.1") {
  failures.push("yazl must be pinned to 3.3.1");
}

const compilerHtml = await readFile(path.join(root, "compiler.html"), "utf8");
if (!compilerHtml.includes("vendor/tailwind-browser-4.3.1.js")) {
  failures.push("compiler.html does not load the pinned vendored compiler");
}

if (failures.length > 0) {
  console.error(`Production checks failed:\n- ${failures.join("\n- ")}`);
  process.exit(1);
}

console.log("Production checks passed.");
