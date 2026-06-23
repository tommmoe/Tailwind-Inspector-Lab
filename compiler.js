"use strict";

const candidate = document.getElementById("candidate");
const scopeSelector = "[data-tailwind-inspector-lab-target='active']";
let activeRequest = null;
let publishTimer = 0;

function generatedStyle() {
  return [...document.head.querySelectorAll("style")].find((style) => {
    return style.type !== "text/tailwindcss" && style.textContent.trim().length > 0;
  });
}

function rewriteSelector(selector, classes) {
  let rewritten = selector;

  for (const className of classes) {
    const escaped = `.${CSS.escape(className)}`;
    rewritten = rewritten.split(escaped).join(`${scopeSelector}${escaped}`);
  }

  return rewritten;
}

function serializeRule(rule, classes) {
  if (rule instanceof CSSStyleRule) {
    const selector = rewriteSelector(rule.selectorText, classes);
    if (selector === rule.selectorText && rule.selectorText.includes(".")) return "";
    const children = rule.cssRules
      ? [...rule.cssRules].map((child) => serializeRule(child, classes)).filter(Boolean).join("")
      : "";
    return `${selector}{${rule.style.cssText}${children}}`;
  }

  if (
    rule instanceof CSSMediaRule ||
    rule instanceof CSSSupportsRule ||
    (typeof CSSContainerRule !== "undefined" && rule instanceof CSSContainerRule) ||
    (typeof CSSLayerBlockRule !== "undefined" && rule instanceof CSSLayerBlockRule)
  ) {
    const children = [...rule.cssRules]
      .map((child) => serializeRule(child, classes))
      .filter(Boolean)
      .join("");
    return children ? `${rule.cssText.slice(0, rule.cssText.indexOf("{"))}{${children}}` : "";
  }

  return rule.cssText;
}

function scopedCss(classes) {
  const style = generatedStyle();
  const sheet = style?.sheet;
  if (!sheet) return "";

  return [...sheet.cssRules]
    .map((rule) => serializeRule(rule, classes))
    .filter(Boolean)
    .join("\n");
}

function publish() {
  if (!activeRequest) return;

  const css = scopedCss(activeRequest.classes);
  if (!css && activeRequest.classes.length > 0) return;

  parent.postMessage({
    source: "tailwind-inspector-lab-compiler",
    requestId: activeRequest.requestId,
    css
  }, location.origin);
}

function schedulePublish() {
  clearTimeout(publishTimer);
  publishTimer = setTimeout(publish, 0);
}

new MutationObserver(schedulePublish).observe(document.head, {
  childList: true,
  characterData: true,
  subtree: true
});

window.addEventListener("message", (event) => {
  if (event.source !== parent || event.origin !== location.origin) return;
  if (event.data?.source !== "tailwind-inspector-lab-panel") return;

  const classes = Array.isArray(event.data.classes)
    ? [...new Set(event.data.classes.filter((item) => typeof item === "string" && item.length <= 256))]
    : [];

  activeRequest = {
    requestId: event.data.requestId,
    classes
  };
  candidate.className = classes.join(" ");
  schedulePublish();
});

parent.postMessage({
  source: "tailwind-inspector-lab-compiler-ready"
}, location.origin);
