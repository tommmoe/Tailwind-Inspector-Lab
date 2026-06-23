import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");
const source = await readFile(path.join(root, "panel.js"), "utf8");
const coreEnd = source.indexOf("const state =");

assert.notEqual(coreEnd, -1, "Could not locate the panel core boundary");

const context = {};
vm.createContext(context);
vm.runInContext(
  `${source.slice(0, coreEnd)}
  globalThis.core = {
    arbitraryValue,
    buildRuleForClass,
    runtimeRulesForClasses,
    classesConflict
  };`,
  context,
  { filename: "panel-core.js" }
);

const { arbitraryValue, buildRuleForClass, runtimeRulesForClasses, classesConflict } = context.core;

assert.equal(buildRuleForClass("p-4"), "padding: 1rem;");
assert.equal(buildRuleForClass("w-1/2"), "width: 50%;");
assert.equal(buildRuleForClass("bg-[#111827]"), "background-color: #111827;");
assert.equal(buildRuleForClass("rounded-[10px]"), "border-radius: 10px;");
assert.equal(buildRuleForClass("bg-[red;}body{display:none]"), null);
assert.equal(arbitraryValue("[calc(100%_-_1rem)]"), "calc(100% - 1rem)");

const selectedRules = runtimeRulesForClasses(["p-4", "unknown-class"]);
assert.deepEqual(Object.keys(selectedRules), ["p-4"]);
assert.equal(selectedRules["p-4"], "padding: 1rem;");

assert.equal(classesConflict("p-2", "p-4"), true);
assert.equal(classesConflict("text-sm", "text-lg"), true);
assert.equal(classesConflict("text-sm", "text-blue-600"), false);

console.log("Core behavior tests passed.");
