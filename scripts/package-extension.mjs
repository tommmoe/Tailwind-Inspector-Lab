import { createHash } from "node:crypto";
import { createReadStream, createWriteStream } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { ZipFile } from "yazl";

const root = path.resolve(import.meta.dirname, "..");
const manifest = JSON.parse(await readFile(path.join(root, "manifest.json"), "utf8"));
const releaseDirectory = path.join(root, "release");
const baseName = `tailwind-inspector-lab-${manifest.version}`;
const archivePath = path.join(releaseDirectory, `${baseName}.zip`);
const checksumPath = path.join(releaseDirectory, `${baseName}.sha256`);
const files = [
  "manifest.json",
  "devtools.html",
  "devtools.js",
  "panel.html",
  "panel.css",
  "panel.js",
  "compiler.html",
  "compiler.js",
  "LICENSE",
  "PRIVACY.md",
  "vendor/tailwind-browser-4.3.1.js",
  "vendor/TAILWIND-LICENSE.txt",
  "icons/icon-16.png",
  "icons/icon-32.png",
  "icons/icon-48.png",
  "icons/icon-128.png"
];
const fixedTimestamp = new Date("2026-01-01T00:00:00.000Z");

await mkdir(releaseDirectory, { recursive: true });

const zip = new ZipFile();
for (const file of files) {
  zip.addFile(path.join(root, file), file, {
    mtime: fixedTimestamp,
    mode: 0o100644
  });
}
zip.end();

await new Promise((resolve, reject) => {
  const output = createWriteStream(archivePath);
  zip.outputStream.pipe(output);
  zip.outputStream.on("error", reject);
  output.on("error", reject);
  output.on("close", resolve);
});

const hash = createHash("sha256");
await new Promise((resolve, reject) => {
  const input = createReadStream(archivePath);
  input.on("data", (chunk) => hash.update(chunk));
  input.on("error", reject);
  input.on("end", resolve);
});

const digest = hash.digest("hex");
await writeFile(checksumPath, `${digest}  ${path.basename(archivePath)}\n`, "utf8");

console.log(`Created ${archivePath}`);
console.log(`Created ${checksumPath}`);
