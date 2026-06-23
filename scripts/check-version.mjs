import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = path.resolve(import.meta.dirname, "..");
const manifest = JSON.parse(await readFile(path.join(root, "manifest.json"), "utf8"));
const packageJson = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
const lockfile = JSON.parse(await readFile(path.join(root, "package-lock.json"), "utf8"));

assert.match(manifest.version, /^\d+\.\d+\.\d+(?:\.\d+)?$/, "Invalid Chrome manifest version");
assert.equal(packageJson.version, manifest.version, "package.json and manifest.json versions differ");
assert.equal(lockfile.version, packageJson.version, "package-lock.json root version differs");
assert.equal(lockfile.packages[""].version, packageJson.version, "package-lock.json package version differs");

if (process.env.GITHUB_REF_TYPE === "tag") {
  assert.equal(process.env.GITHUB_REF_NAME, `v${manifest.version}`, `Release tag must be v${manifest.version}`);
}

console.log(`Version ${manifest.version} is consistent.`);
