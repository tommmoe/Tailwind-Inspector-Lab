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
    runtimeMediaRulesForClasses,
    classesConflict,
    defaultBreakpoints,
    splitClassVariants,
    parseBreakpointList,
    classWidthProfile,
    classAppliesAtWidth,
    breakpointAtWidth,
    previewWidthForBreakpoint,
    analyzeClasses
  };`,
  context,
  { filename: "panel-core.js" }
);

const {
  arbitraryValue,
  buildRuleForClass,
  runtimeRulesForClasses,
  runtimeMediaRulesForClasses,
  classesConflict,
  splitClassVariants,
  parseBreakpointList,
  classWidthProfile,
  classAppliesAtWidth,
  breakpointAtWidth,
  previewWidthForBreakpoint,
  analyzeClasses
} = context.core;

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

/* Values cross the vm realm boundary, so compare their plain shapes. */
const plain = (value) => JSON.parse(JSON.stringify(value));

assert.deepEqual(plain(splitClassVariants("md:hover:bg-[color:var(--brand)]")), {
  variants: ["md", "hover"],
  utility: "bg-[color:var(--brand)]"
});
assert.deepEqual(plain(splitClassVariants("px-4")), { variants: [], utility: "px-4" });

assert.deepEqual(plain(parseBreakpointList([["md", "48rem"], ["sm", "40rem"], ["bad", "auto"]], 16)), [
  { name: "sm", min: 640 },
  { name: "md", min: 768 }
]);

assert.equal(classWidthProfile("md:px-4").min, 768);
assert.equal(classWidthProfile("max-md:px-4").max, 768);
assert.equal(classWidthProfile("min-[900px]:px-4").min, 900);
assert.deepEqual(plain(classWidthProfile("md:hover:px-4").stateVariants), ["hover"]);

assert.equal(classAppliesAtWidth("md:flex", 800), true);
assert.equal(classAppliesAtWidth("md:flex", 700), false);
assert.equal(classAppliesAtWidth("max-md:hidden", 700), true);
assert.equal(classAppliesAtWidth("max-md:hidden", 768), false);
assert.equal(classAppliesAtWidth("px-4", 320), true);

assert.equal(breakpointAtWidth(500), "base");
assert.equal(breakpointAtWidth(1300), "xl");
assert.equal(previewWidthForBreakpoint("base"), 639);
assert.equal(previewWidthForBreakpoint("lg"), 1024);

const analysis = analyzeClasses(["px-2", "md:px-6", "xl:px-10", "hover:px-8", "max-md:hidden"], 800);
assert.deepEqual(
  plain(analysis).map((entry) => [entry.className, entry.status]),
  [
    ["px-2", "overridden"],
    ["md:px-6", "active"],
    ["xl:px-10", "inactive"],
    ["hover:px-8", "conditional"],
    ["max-md:hidden", "inactive"]
  ]
);
assert.equal(analysis[0].overriddenBy, "md:px-6");
assert.equal(analysis[2].range, "1280px and up");

assert.equal(classesConflict("px-2", "md:px-4"), false);
assert.equal(classesConflict("md:px-4", "md:px-6"), true);
assert.equal(classesConflict("hover:flex", "md:hover:flex"), false);

assert.deepEqual(plain(runtimeMediaRulesForClasses(["md:p-4", "p-4", "md:hover:p-4", "md:nonsense"])), [
  { media: "(min-width: 768px)", name: "md:p-4", body: "padding: 1rem;" }
]);
assert.deepEqual(plain(runtimeMediaRulesForClasses(["max-md:p-4"])), [
  { media: "(max-width: 767.98px)", name: "max-md:p-4", body: "padding: 1rem;" }
]);

console.log("Core behavior tests passed.");
