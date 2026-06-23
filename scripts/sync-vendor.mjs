import { copyFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const packageRoot = path.join(root, "node_modules", "@tailwindcss", "browser");
const vendorDirectory = path.join(root, "vendor");
const packageJson = JSON.parse(await readFile(path.join(packageRoot, "package.json"), "utf8"));

if (packageJson.version !== "4.3.1") {
  throw new Error(`Expected @tailwindcss/browser 4.3.1, found ${packageJson.version}`);
}

await mkdir(vendorDirectory, { recursive: true });
await copyFile(path.join(packageRoot, "dist", "index.global.js"), path.join(vendorDirectory, "tailwind-browser-4.3.1.js"));
await copyFile(path.join(packageRoot, "LICENSE"), path.join(vendorDirectory, "TAILWIND-LICENSE.txt"));

console.log(`Synced @tailwindcss/browser ${packageJson.version} into vendor/.`);
