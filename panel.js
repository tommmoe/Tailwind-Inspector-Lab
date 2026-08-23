"use strict";

let utilityGroups = [
  {
    title: "Layout",
    utilities: ["block", "inline-block", "inline", "flex", "inline-flex", "grid", "hidden", "relative", "absolute", "fixed", "sticky", "static", "overflow-hidden", "overflow-auto", "overflow-scroll", "overflow-visible", "z-0", "z-10", "z-20", "z-50"]
  },
  {
    title: "Flex",
    utilities: ["flex-row", "flex-col", "flex-row-reverse", "flex-col-reverse", "flex-wrap", "flex-nowrap", "flex-1", "grow", "grow-0", "shrink", "shrink-0", "items-start", "items-center", "items-end", "items-stretch", "justify-start", "justify-center", "justify-between", "justify-around", "justify-evenly", "justify-end", "content-center", "self-start", "self-center", "self-end", "gap-1", "gap-2", "gap-3", "gap-4", "gap-6", "gap-8"]
  },
  {
    title: "Grid",
    utilities: ["grid-cols-1", "grid-cols-2", "grid-cols-3", "grid-cols-4", "grid-cols-6", "grid-cols-12", "col-span-1", "col-span-2", "col-span-3", "col-span-4", "col-span-full", "place-items-start", "place-items-center", "place-items-end"]
  },
  {
    title: "Spacing",
    utilities: ["p-0", "p-px", "p-1", "p-1.5", "p-2", "p-2.5", "p-3", "p-4", "p-5", "p-6", "p-8", "p-[18px]", "px-2", "px-3", "px-4", "px-6", "px-[24px]", "py-1", "py-2", "py-3", "py-4", "m-0", "m-auto", "m-2", "m-4", "mt-2", "mt-4", "mb-2", "mb-4", "mx-auto"]
  },
  {
    title: "Sizing",
    utilities: ["w-full", "w-auto", "w-fit", "w-screen", "w-1/2", "w-1/3", "w-2/3", "w-1/4", "w-[320px]", "h-full", "h-auto", "h-screen", "h-[240px]", "min-w-0", "min-h-0", "max-w-sm", "max-w-md", "max-w-lg", "max-w-xl", "max-w-2xl", "max-w-none"]
  },
  {
    title: "Typography",
    utilities: ["text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl", "text-3xl", "text-[22px]", "font-light", "font-normal", "font-medium", "font-semibold", "font-bold", "font-extrabold", "italic", "not-italic", "uppercase", "lowercase", "capitalize", "normal-case", "text-left", "text-center", "text-right", "leading-none", "leading-tight", "leading-snug", "leading-normal", "tracking-tight", "tracking-normal", "tracking-wide"]
  },
  {
    title: "Color",
    utilities: ["text-slate-500", "text-slate-700", "text-slate-900", "text-white", "text-black", "text-red-600", "text-blue-600", "text-emerald-600", "text-[#2563eb]", "bg-transparent", "bg-white", "bg-slate-100", "bg-slate-900", "bg-red-500", "bg-blue-500", "bg-emerald-500", "bg-[#111827]"]
  },
  {
    title: "Border",
    utilities: ["border", "border-0", "border-2", "border-slate-200", "border-slate-400", "border-red-500", "border-blue-500", "rounded-none", "rounded-sm", "rounded", "rounded-md", "rounded-lg", "rounded-xl", "rounded-2xl", "rounded-full", "rounded-[10px]", "shadow", "shadow-sm", "shadow-md", "shadow-lg", "shadow-none"]
  },
  {
    title: "Effects",
    utilities: ["opacity-0", "opacity-25", "opacity-50", "opacity-75", "opacity-100", "cursor-pointer", "cursor-default", "select-none", "select-text", "pointer-events-none", "pointer-events-auto"]
  }
];

let utilityCatalog = [];

const utilityRules = {
  block: "display: block;",
  "inline-block": "display: inline-block;",
  inline: "display: inline;",
  flex: "display: flex;",
  "inline-flex": "display: inline-flex;",
  grid: "display: grid;",
  hidden: "display: none;",
  relative: "position: relative;",
  absolute: "position: absolute;",
  fixed: "position: fixed;",
  sticky: "position: sticky;",
  "overflow-hidden": "overflow: hidden;",
  "overflow-auto": "overflow: auto;",
  "flex-row": "flex-direction: row;",
  "flex-col": "flex-direction: column;",
  "flex-wrap": "flex-wrap: wrap;",
  "items-start": "align-items: flex-start;",
  "items-center": "align-items: center;",
  "items-end": "align-items: flex-end;",
  "items-stretch": "align-items: stretch;",
  "justify-start": "justify-content: flex-start;",
  "justify-center": "justify-content: center;",
  "justify-between": "justify-content: space-between;",
  "justify-end": "justify-content: flex-end;",
  "gap-1": "gap: 0.25rem;",
  "gap-2": "gap: 0.5rem;",
  "gap-3": "gap: 0.75rem;",
  "gap-4": "gap: 1rem;",
  "gap-6": "gap: 1.5rem;",
  "gap-8": "gap: 2rem;",
  "p-0": "padding: 0;",
  "p-1": "padding: 0.25rem;",
  "p-2": "padding: 0.5rem;",
  "p-3": "padding: 0.75rem;",
  "p-4": "padding: 1rem;",
  "p-6": "padding: 1.5rem;",
  "p-8": "padding: 2rem;",
  "px-2": "padding-left: 0.5rem; padding-right: 0.5rem;",
  "px-3": "padding-left: 0.75rem; padding-right: 0.75rem;",
  "px-4": "padding-left: 1rem; padding-right: 1rem;",
  "py-1": "padding-top: 0.25rem; padding-bottom: 0.25rem;",
  "py-2": "padding-top: 0.5rem; padding-bottom: 0.5rem;",
  "py-3": "padding-top: 0.75rem; padding-bottom: 0.75rem;",
  "m-0": "margin: 0;",
  "m-auto": "margin: auto;",
  "mt-2": "margin-top: 0.5rem;",
  "mt-4": "margin-top: 1rem;",
  "mb-2": "margin-bottom: 0.5rem;",
  "mb-4": "margin-bottom: 1rem;",
  "w-full": "width: 100%;",
  "w-auto": "width: auto;",
  "w-fit": "width: fit-content;",
  "w-screen": "width: 100vw;",
  "h-full": "height: 100%;",
  "h-auto": "height: auto;",
  "h-screen": "height: 100vh;",
  "min-w-0": "min-width: 0;",
  "max-w-sm": "max-width: 24rem;",
  "max-w-md": "max-width: 28rem;",
  "max-w-lg": "max-width: 32rem;",
  "max-w-xl": "max-width: 36rem;",
  "max-w-2xl": "max-width: 42rem;",
  "text-xs": "font-size: 0.75rem; line-height: 1rem;",
  "text-sm": "font-size: 0.875rem; line-height: 1.25rem;",
  "text-base": "font-size: 1rem; line-height: 1.5rem;",
  "text-lg": "font-size: 1.125rem; line-height: 1.75rem;",
  "text-xl": "font-size: 1.25rem; line-height: 1.75rem;",
  "font-normal": "font-weight: 400;",
  "font-medium": "font-weight: 500;",
  "font-semibold": "font-weight: 600;",
  "font-bold": "font-weight: 700;",
  "text-left": "text-align: left;",
  "text-center": "text-align: center;",
  "text-right": "text-align: right;",
  "leading-tight": "line-height: 1.25;",
  "leading-normal": "line-height: 1.5;",
  "text-slate-900": "color: rgb(15 23 42);",
  "text-white": "color: rgb(255 255 255);",
  "text-red-600": "color: rgb(220 38 38);",
  "text-blue-600": "color: rgb(37 99 235);",
  "text-emerald-600": "color: rgb(5 150 105);",
  "bg-white": "background-color: rgb(255 255 255);",
  "bg-slate-100": "background-color: rgb(241 245 249);",
  "bg-slate-900": "background-color: rgb(15 23 42);",
  "bg-red-500": "background-color: rgb(239 68 68);",
  "bg-blue-500": "background-color: rgb(59 130 246);",
  "bg-emerald-500": "background-color: rgb(16 185 129);",
  border: "border-width: 1px; border-style: solid;",
  "border-0": "border-width: 0;",
  "border-2": "border-width: 2px; border-style: solid;",
  "rounded-none": "border-radius: 0;",
  rounded: "border-radius: 0.25rem;",
  "rounded-md": "border-radius: 0.375rem;",
  "rounded-lg": "border-radius: 0.5rem;",
  "rounded-full": "border-radius: 9999px;",
  shadow: "box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);",
  "shadow-md": "box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);",
  "shadow-lg": "box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);"
};

Object.assign(utilityRules, {
  static: "position: static;",
  "overflow-scroll": "overflow: scroll;",
  "overflow-visible": "overflow: visible;",
  "z-0": "z-index: 0;",
  "z-10": "z-index: 10;",
  "z-20": "z-index: 20;",
  "z-50": "z-index: 50;",
  "flex-row-reverse": "flex-direction: row-reverse;",
  "flex-col-reverse": "flex-direction: column-reverse;",
  "flex-nowrap": "flex-wrap: nowrap;",
  "flex-1": "flex: 1 1 0%;",
  grow: "flex-grow: 1;",
  "grow-0": "flex-grow: 0;",
  shrink: "flex-shrink: 1;",
  "shrink-0": "flex-shrink: 0;",
  "justify-around": "justify-content: space-around;",
  "justify-evenly": "justify-content: space-evenly;",
  "content-center": "align-content: center;",
  "self-start": "align-self: flex-start;",
  "self-center": "align-self: center;",
  "self-end": "align-self: flex-end;",
  "grid-cols-1": "grid-template-columns: repeat(1, minmax(0, 1fr));",
  "grid-cols-2": "grid-template-columns: repeat(2, minmax(0, 1fr));",
  "grid-cols-3": "grid-template-columns: repeat(3, minmax(0, 1fr));",
  "grid-cols-4": "grid-template-columns: repeat(4, minmax(0, 1fr));",
  "grid-cols-6": "grid-template-columns: repeat(6, minmax(0, 1fr));",
  "grid-cols-12": "grid-template-columns: repeat(12, minmax(0, 1fr));",
  "col-span-1": "grid-column: span 1 / span 1;",
  "col-span-2": "grid-column: span 2 / span 2;",
  "col-span-3": "grid-column: span 3 / span 3;",
  "col-span-4": "grid-column: span 4 / span 4;",
  "col-span-full": "grid-column: 1 / -1;",
  "place-items-start": "place-items: start;",
  "place-items-center": "place-items: center;",
  "place-items-end": "place-items: end;",
  "min-h-0": "min-height: 0;",
  "max-w-none": "max-width: none;",
  "text-2xl": "font-size: 1.5rem; line-height: 2rem;",
  "text-3xl": "font-size: 1.875rem; line-height: 2.25rem;",
  "text-4xl": "font-size: 2.25rem; line-height: 2.5rem;",
  "text-5xl": "font-size: 3rem; line-height: 1;",
  "text-6xl": "font-size: 3.75rem; line-height: 1;",
  "text-7xl": "font-size: 4.5rem; line-height: 1;",
  "text-8xl": "font-size: 6rem; line-height: 1;",
  "text-9xl": "font-size: 8rem; line-height: 1;",
  "font-light": "font-weight: 300;",
  "font-extrabold": "font-weight: 800;",
  italic: "font-style: italic;",
  "not-italic": "font-style: normal;",
  uppercase: "text-transform: uppercase;",
  lowercase: "text-transform: lowercase;",
  capitalize: "text-transform: capitalize;",
  "normal-case": "text-transform: none;",
  "leading-none": "line-height: 1;",
  "leading-snug": "line-height: 1.375;",
  "tracking-tight": "letter-spacing: -0.025em;",
  "tracking-normal": "letter-spacing: 0;",
  "tracking-wide": "letter-spacing: 0.025em;",
  "text-slate-500": "color: rgb(100 116 139);",
  "text-slate-700": "color: rgb(51 65 85);",
  "text-black": "color: rgb(0 0 0);",
  "bg-black": "background-color: rgb(0 0 0);",
  "border-black": "border-color: rgb(0 0 0);",
  "border-white": "border-color: rgb(255 255 255);",
  "border-transparent": "border-color: transparent;",
  "bg-transparent": "background-color: transparent;",
  "border-slate-200": "border-color: rgb(226 232 240);",
  "border-slate-400": "border-color: rgb(148 163 184);",
  "border-red-500": "border-color: rgb(239 68 68);",
  "border-blue-500": "border-color: rgb(59 130 246);",
  "rounded-sm": "border-radius: 0.125rem;",
  "rounded-xl": "border-radius: 0.75rem;",
  "rounded-2xl": "border-radius: 1rem;",
  "shadow-sm": "box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);",
  "shadow-none": "box-shadow: none;",
  "opacity-0": "opacity: 0;",
  "opacity-25": "opacity: 0.25;",
  "opacity-50": "opacity: 0.5;",
  "opacity-75": "opacity: 0.75;",
  "opacity-100": "opacity: 1;",
  "cursor-pointer": "cursor: pointer;",
  "cursor-default": "cursor: default;",
  "select-none": "user-select: none;",
  "select-text": "user-select: text;",
  "pointer-events-none": "pointer-events: none;",
  "pointer-events-auto": "pointer-events: auto;"
});

const spacingScale = {
  "0": "0",
  px: "1px",
  "0.5": "0.125rem",
  "1": "0.25rem",
  "1.5": "0.375rem",
  "2": "0.5rem",
  "2.5": "0.625rem",
  "3": "0.75rem",
  "3.5": "0.875rem",
  "4": "1rem",
  "5": "1.25rem",
  "6": "1.5rem",
  "7": "1.75rem",
  "8": "2rem",
  "10": "2.5rem",
  "12": "3rem",
  "16": "4rem",
  "20": "5rem",
  "24": "6rem",
  "32": "8rem"
};

const fractionScale = {
  "1/2": "50%",
  "1/3": "33.333333%",
  "2/3": "66.666667%",
  "1/4": "25%",
  "2/4": "50%",
  "3/4": "75%",
  "1/5": "20%",
  "2/5": "40%",
  "3/5": "60%",
  "4/5": "80%",
  "1/6": "16.666667%",
  "2/6": "33.333333%",
  "3/6": "50%",
  "4/6": "66.666667%",
  "5/6": "83.333333%",
  "1/12": "8.333333%",
  "2/12": "16.666667%",
  "3/12": "25%",
  "4/12": "33.333333%",
  "5/12": "41.666667%",
  "6/12": "50%",
  "7/12": "58.333333%",
  "8/12": "66.666667%",
  "9/12": "75%",
  "10/12": "83.333333%",
  "11/12": "91.666667%"
};

const colorPalette = {
  slate: {
    50: "rgb(248 250 252)",
    100: "rgb(241 245 249)",
    200: "rgb(226 232 240)",
    300: "rgb(203 213 225)",
    400: "rgb(148 163 184)",
    500: "rgb(100 116 139)",
    600: "rgb(71 85 105)",
    700: "rgb(51 65 85)",
    800: "rgb(30 41 59)",
    900: "rgb(15 23 42)",
    950: "rgb(2 6 23)"
  },
  gray: {
    50: "rgb(249 250 251)",
    100: "rgb(243 244 246)",
    200: "rgb(229 231 235)",
    300: "rgb(209 213 219)",
    400: "rgb(156 163 175)",
    500: "rgb(107 114 128)",
    600: "rgb(75 85 99)",
    700: "rgb(55 65 81)",
    800: "rgb(31 41 55)",
    900: "rgb(17 24 39)",
    950: "rgb(3 7 18)"
  },
  red: { 50: "rgb(254 242 242)", 100: "rgb(254 226 226)", 200: "rgb(254 202 202)", 300: "rgb(252 165 165)", 400: "rgb(248 113 113)", 500: "rgb(239 68 68)", 600: "rgb(220 38 38)", 700: "rgb(185 28 28)", 800: "rgb(153 27 27)", 900: "rgb(127 29 29)", 950: "rgb(69 10 10)" },
  orange: { 50: "rgb(255 247 237)", 100: "rgb(255 237 213)", 200: "rgb(254 215 170)", 300: "rgb(253 186 116)", 400: "rgb(251 146 60)", 500: "rgb(249 115 22)", 600: "rgb(234 88 12)", 700: "rgb(194 65 12)", 800: "rgb(154 52 18)", 900: "rgb(124 45 18)", 950: "rgb(67 20 7)" },
  amber: { 50: "rgb(255 251 235)", 100: "rgb(254 243 199)", 200: "rgb(253 230 138)", 300: "rgb(252 211 77)", 400: "rgb(251 191 36)", 500: "rgb(245 158 11)", 600: "rgb(217 119 6)", 700: "rgb(180 83 9)", 800: "rgb(146 64 14)", 900: "rgb(120 53 15)", 950: "rgb(69 26 3)" },
  yellow: { 50: "rgb(254 252 232)", 100: "rgb(254 249 195)", 200: "rgb(254 240 138)", 300: "rgb(253 224 71)", 400: "rgb(250 204 21)", 500: "rgb(234 179 8)", 600: "rgb(202 138 4)", 700: "rgb(161 98 7)", 800: "rgb(133 77 14)", 900: "rgb(113 63 18)", 950: "rgb(66 32 6)" },
  green: { 50: "rgb(240 253 244)", 100: "rgb(220 252 231)", 200: "rgb(187 247 208)", 300: "rgb(134 239 172)", 400: "rgb(74 222 128)", 500: "rgb(34 197 94)", 600: "rgb(22 163 74)", 700: "rgb(21 128 61)", 800: "rgb(22 101 52)", 900: "rgb(20 83 45)", 950: "rgb(5 46 22)" },
  emerald: { 50: "rgb(236 253 245)", 100: "rgb(209 250 229)", 200: "rgb(167 243 208)", 300: "rgb(110 231 183)", 400: "rgb(52 211 153)", 500: "rgb(16 185 129)", 600: "rgb(5 150 105)", 700: "rgb(4 120 87)", 800: "rgb(6 95 70)", 900: "rgb(6 78 59)", 950: "rgb(2 44 34)" },
  teal: { 50: "rgb(240 253 250)", 100: "rgb(204 251 241)", 200: "rgb(153 246 228)", 300: "rgb(94 234 212)", 400: "rgb(45 212 191)", 500: "rgb(20 184 166)", 600: "rgb(13 148 136)", 700: "rgb(15 118 110)", 800: "rgb(17 94 89)", 900: "rgb(19 78 74)", 950: "rgb(4 47 46)" },
  cyan: { 50: "rgb(236 254 255)", 100: "rgb(207 250 254)", 200: "rgb(165 243 252)", 300: "rgb(103 232 249)", 400: "rgb(34 211 238)", 500: "rgb(6 182 212)", 600: "rgb(8 145 178)", 700: "rgb(14 116 144)", 800: "rgb(21 94 117)", 900: "rgb(22 78 99)", 950: "rgb(8 51 68)" },
  sky: { 50: "rgb(240 249 255)", 100: "rgb(224 242 254)", 200: "rgb(186 230 253)", 300: "rgb(125 211 252)", 400: "rgb(56 189 248)", 500: "rgb(14 165 233)", 600: "rgb(2 132 199)", 700: "rgb(3 105 161)", 800: "rgb(7 89 133)", 900: "rgb(12 74 110)", 950: "rgb(8 47 73)" },
  blue: { 50: "rgb(239 246 255)", 100: "rgb(219 234 254)", 200: "rgb(191 219 254)", 300: "rgb(147 197 253)", 400: "rgb(96 165 250)", 500: "rgb(59 130 246)", 600: "rgb(37 99 235)", 700: "rgb(29 78 216)", 800: "rgb(30 64 175)", 900: "rgb(30 58 138)", 950: "rgb(23 37 84)" },
  indigo: { 50: "rgb(238 242 255)", 100: "rgb(224 231 255)", 200: "rgb(199 210 254)", 300: "rgb(165 180 252)", 400: "rgb(129 140 248)", 500: "rgb(99 102 241)", 600: "rgb(79 70 229)", 700: "rgb(67 56 202)", 800: "rgb(55 48 163)", 900: "rgb(49 46 129)", 950: "rgb(30 27 75)" },
  violet: { 50: "rgb(245 243 255)", 100: "rgb(237 233 254)", 200: "rgb(221 214 254)", 300: "rgb(196 181 253)", 400: "rgb(167 139 250)", 500: "rgb(139 92 246)", 600: "rgb(124 58 237)", 700: "rgb(109 40 217)", 800: "rgb(91 33 182)", 900: "rgb(76 29 149)", 950: "rgb(46 16 101)" },
  purple: { 50: "rgb(250 245 255)", 100: "rgb(243 232 255)", 200: "rgb(233 213 255)", 300: "rgb(216 180 254)", 400: "rgb(192 132 252)", 500: "rgb(168 85 247)", 600: "rgb(147 51 234)", 700: "rgb(126 34 206)", 800: "rgb(107 33 168)", 900: "rgb(88 28 135)", 950: "rgb(59 7 100)" },
  pink: { 50: "rgb(253 242 248)", 100: "rgb(252 231 243)", 200: "rgb(251 207 232)", 300: "rgb(249 168 212)", 400: "rgb(244 114 182)", 500: "rgb(236 72 153)", 600: "rgb(219 39 119)", 700: "rgb(190 24 93)", 800: "rgb(157 23 77)", 900: "rgb(131 24 67)", 950: "rgb(80 7 36)" }
};

function appendRule(name, body) {
  utilityRules[name] = body;
  return name;
}

function generateTailwindCatalog() {
  const spacingKeys = Object.keys(spacingScale);
  const fractionKeys = Object.keys(fractionScale);
  const colors = [];

  for (const [family, scale] of Object.entries(colorPalette)) {
    for (const [step, value] of Object.entries(scale)) {
      colors.push(`${family}-${step}`);
      appendRule(`text-${family}-${step}`, `color: ${value};`);
      appendRule(`bg-${family}-${step}`, `background-color: ${value};`);
      appendRule(`border-${family}-${step}`, `border-color: ${value};`);
      appendRule(`ring-${family}-${step}`, `--tw-ring-color: ${value}; box-shadow: 0 0 0 3px var(--tw-ring-color);`);
      appendRule(`decoration-${family}-${step}`, `text-decoration-color: ${value};`);
    }
  }

  appendRule("text-transparent", "color: transparent;");
  appendRule("text-current", "color: currentColor;");
  appendRule("bg-current", "background-color: currentColor;");
  appendRule("border-current", "border-color: currentColor;");

  const spacing = [];
  for (const key of spacingKeys) {
    for (const prefix of ["p", "px", "py", "pt", "pr", "pb", "pl", "m", "mx", "my", "mt", "mr", "mb", "ml", "gap", "gap-x", "gap-y", "space-x", "space-y"]) {
      spacing.push(`${prefix}-${key}`);
    }
    for (const prefix of ["top", "right", "bottom", "left", "inset", "inset-x", "inset-y", "translate-x", "translate-y", "scroll-m", "scroll-p"]) {
      spacing.push(`${prefix}-${key}`);
    }
  }

  const sizing = [];
  for (const key of [...spacingKeys, ...fractionKeys]) {
    for (const prefix of ["w", "h", "min-w", "min-h", "max-w", "max-h", "basis"]) {
      sizing.push(`${prefix}-${key}`);
    }
  }

  for (const key of ["auto", "full", "screen", "svw", "lvw", "dvw", "svh", "lvh", "dvh", "min", "max", "fit"]) {
    sizing.push(`w-${key}`, `h-${key}`);
  }

  const generatedGroups = [
    {
      title: "Layout",
      utilities: [
        "container", "box-border", "box-content", "block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden",
        "static", "fixed", "absolute", "relative", "sticky", "visible", "invisible", "collapse",
        "overflow-auto", "overflow-hidden", "overflow-clip", "overflow-visible", "overflow-scroll", "overflow-x-auto", "overflow-x-hidden", "overflow-y-auto", "overflow-y-hidden",
        "z-0", "z-10", "z-20", "z-30", "z-40", "z-50", "z-auto"
      ]
    },
    {
      title: "Position",
      utilities: spacing.filter((item) => /^(top|right|bottom|left|inset)/.test(item)).concat(["inset-auto", "top-auto", "right-auto", "bottom-auto", "left-auto"])
    },
    {
      title: "Flex",
      utilities: [
        "flex-row", "flex-row-reverse", "flex-col", "flex-col-reverse", "flex-wrap", "flex-wrap-reverse", "flex-nowrap", "flex-1", "flex-auto", "flex-initial", "flex-none", "grow", "grow-0", "shrink", "shrink-0",
        "order-first", "order-last", "order-none", "items-start", "items-end", "items-center", "items-baseline", "items-stretch", "justify-normal", "justify-start", "justify-end", "justify-center", "justify-between", "justify-around", "justify-evenly", "justify-stretch",
        "content-normal", "content-center", "content-start", "content-end", "content-between", "content-around", "content-evenly", "content-baseline", "content-stretch", "self-auto", "self-start", "self-end", "self-center", "self-stretch", "self-baseline"
      ].concat(spacing.filter((item) => /^gap/.test(item)))
    },
    {
      title: "Grid",
      utilities: [
        ...Array.from({ length: 12 }, (_, index) => `grid-cols-${index + 1}`), "grid-cols-none", "grid-cols-subgrid",
        ...Array.from({ length: 12 }, (_, index) => `grid-rows-${index + 1}`), "grid-rows-none", "grid-rows-subgrid",
        ...Array.from({ length: 12 }, (_, index) => `col-span-${index + 1}`), "col-span-full", "col-auto",
        ...Array.from({ length: 12 }, (_, index) => `row-span-${index + 1}`), "row-span-full", "row-auto",
        "auto-cols-auto", "auto-cols-min", "auto-cols-max", "auto-cols-fr", "auto-rows-auto", "auto-rows-min", "auto-rows-max", "auto-rows-fr", "grid-flow-row", "grid-flow-col", "grid-flow-dense", "grid-flow-row-dense", "grid-flow-col-dense", "place-content-center", "place-content-start", "place-content-end", "place-content-between", "place-content-around", "place-content-evenly", "place-content-baseline", "place-content-stretch", "place-items-start", "place-items-end", "place-items-center", "place-items-baseline", "place-items-stretch", "place-self-auto", "place-self-start", "place-self-end", "place-self-center", "place-self-stretch"
      ]
    },
    { title: "Spacing", utilities: spacing.filter((item) => /^(p|m|space)/.test(item)).concat(["mx-auto", "my-auto", "m-auto", "ml-auto", "mr-auto", "mt-auto", "mb-auto", "p-[18px]", "px-[24px]", "mt-[32px]"]) },
    { title: "Sizing", utilities: sizing.concat(["w-auto", "w-full", "w-screen", "w-svw", "w-lvw", "w-dvw", "w-min", "w-max", "w-fit", "h-auto", "h-full", "h-screen", "h-svh", "h-lvh", "h-dvh", "h-min", "h-max", "h-fit", "min-w-0", "min-w-full", "min-w-min", "min-w-max", "min-w-fit", "max-w-none", "max-w-xs", "max-w-sm", "max-w-md", "max-w-lg", "max-w-xl", "max-w-2xl", "max-w-3xl", "max-w-4xl", "max-w-5xl", "max-w-6xl", "max-w-7xl", "w-[320px]", "h-[240px]", "max-w-[960px]"]) },
    {
      title: "Typography",
      utilities: [
        "font-sans", "font-serif", "font-mono", "text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl", "text-3xl", "text-4xl", "text-5xl", "text-6xl", "text-7xl", "text-8xl", "text-9xl", "text-[22px]",
        "font-thin", "font-extralight", "font-light", "font-normal", "font-medium", "font-semibold", "font-bold", "font-extrabold", "font-black", "italic", "not-italic", "uppercase", "lowercase", "capitalize", "normal-case",
        "underline", "overline", "line-through", "no-underline", "text-left", "text-center", "text-right", "text-justify", "align-baseline", "align-top", "align-middle", "align-bottom", "truncate", "text-ellipsis", "text-clip", "whitespace-normal", "whitespace-nowrap", "break-normal", "break-words", "break-all",
        "leading-none", "leading-tight", "leading-snug", "leading-normal", "leading-relaxed", "leading-loose", "tracking-tighter", "tracking-tight", "tracking-normal", "tracking-wide", "tracking-wider", "tracking-widest"
      ].concat(colors.flatMap((color) => [`text-${color}`, `decoration-${color}`]))
    },
    { title: "Color", utilities: ["text-black", "text-white", "text-transparent", "text-current", "bg-black", "bg-white", "bg-transparent", "bg-current", "border-black", "border-white", "border-transparent", "border-current"].concat(colors.flatMap((color) => [`text-${color}`, `bg-${color}`, `border-${color}`])) },
    {
      title: "Border",
      utilities: [
        "border", "border-0", "border-2", "border-4", "border-8", "border-x", "border-y", "border-t", "border-r", "border-b", "border-l", "border-solid", "border-dashed", "border-dotted", "border-double", "border-hidden", "border-none",
        "rounded-none", "rounded-sm", "rounded", "rounded-md", "rounded-lg", "rounded-xl", "rounded-2xl", "rounded-3xl", "rounded-full", "rounded-[10px]",
        "divide-x", "divide-y", "outline-none", "outline", "outline-0", "outline-1", "outline-2", "outline-4", "ring", "ring-0", "ring-1", "ring-2", "ring-4", "ring-8"
      ].concat(colors.map((color) => `border-${color}`))
    },
    {
      title: "Effects",
      utilities: [
        "shadow-sm", "shadow", "shadow-md", "shadow-lg", "shadow-xl", "shadow-2xl", "shadow-inner", "shadow-none", "opacity-0", "opacity-5", "opacity-10", "opacity-20", "opacity-25", "opacity-30", "opacity-40", "opacity-50", "opacity-60", "opacity-70", "opacity-75", "opacity-80", "opacity-90", "opacity-95", "opacity-100",
        "blur-none", "blur-sm", "blur", "blur-md", "blur-lg", "blur-xl", "grayscale", "grayscale-0", "invert", "invert-0", "sepia", "sepia-0", "brightness-50", "brightness-75", "brightness-90", "brightness-100", "brightness-110", "brightness-125", "contrast-50", "contrast-75", "contrast-100", "contrast-125", "saturate-50", "saturate-100", "saturate-150"
      ]
    },
    {
      title: "Transforms",
      utilities: [
        "transform", "transform-none", "origin-center", "origin-top", "origin-top-right", "origin-right", "origin-bottom-right", "origin-bottom", "origin-bottom-left", "origin-left", "origin-top-left",
        "scale-0", "scale-50", "scale-75", "scale-90", "scale-95", "scale-100", "scale-105", "scale-110", "scale-125", "scale-150",
        "rotate-0", "rotate-1", "rotate-2", "rotate-3", "rotate-6", "rotate-12", "rotate-45", "rotate-90", "rotate-180",
        "translate-x-0", "translate-y-0", "translate-x-1", "translate-y-1", "translate-x-2", "translate-y-2", "translate-x-4", "translate-y-4", "translate-x-1/2", "translate-y-1/2"
      ]
    },
    {
      title: "Interactivity",
      utilities: ["cursor-auto", "cursor-default", "cursor-pointer", "cursor-wait", "cursor-text", "cursor-move", "cursor-help", "cursor-not-allowed", "select-none", "select-text", "select-all", "select-auto", "pointer-events-none", "pointer-events-auto", "resize-none", "resize-y", "resize-x", "resize", "scroll-auto", "scroll-smooth", "touch-auto", "touch-none", "touch-pan-x", "touch-pan-y"]
    }
  ];

  utilityGroups = generatedGroups.map((group) => ({
    title: group.title,
    utilities: [...new Set(group.utilities)].filter(Boolean)
  }));

  utilityCatalog = utilityGroups.flatMap((group) => {
    return group.utilities.map((name) => ({ name, group: group.title }));
  });
}

generateTailwindCatalog();

function arbitraryValue(value) {
  const match = value.match(/^\[(.+)]$/);
  if (!match) return null;

  const candidate = match[1].replaceAll("_", " ").trim();
  if (
    candidate.length === 0 ||
    candidate.length > 200 ||
    /[{};<>\u0000-\u001f\u007f]/.test(candidate)
  ) {
    return null;
  }

  return candidate;
}

function spacingValue(value) {
  return arbitraryValue(value) || spacingScale[value] || null;
}

function sizeValue(value) {
  if (value === "full") return "100%";
  if (value === "screen") return "100vw";
  if (value === "svw") return "100svw";
  if (value === "lvw") return "100lvw";
  if (value === "dvw") return "100dvw";
  if (value === "svh") return "100svh";
  if (value === "lvh") return "100lvh";
  if (value === "dvh") return "100dvh";
  if (value === "auto") return "auto";
  if (value === "fit") return "fit-content";
  if (value === "min") return "min-content";
  if (value === "max") return "max-content";
  return arbitraryValue(value) || fractionScale[value] || spacingScale[value] || null;
}

function buildRuleForClass(className) {
  if (utilityRules[className]) return utilityRules[className];

  const spacingMatch = className.match(/^(-?)(p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml)-(.+)$/);
  if (spacingMatch) {
    const [, negative, type, rawValue] = spacingMatch;
    let value = rawValue === "auto" ? "auto" : spacingValue(rawValue);
    if (!value) return null;
    if (negative && value !== "auto" && value !== "0") value = `calc(${value} * -1)`;
    const property = type.startsWith("p") ? "padding" : "margin";
    const sides = {
      p: [property],
      px: [`${property}-left`, `${property}-right`],
      py: [`${property}-top`, `${property}-bottom`],
      pt: [`${property}-top`],
      pr: [`${property}-right`],
      pb: [`${property}-bottom`],
      pl: [`${property}-left`],
      m: [property],
      mx: [`${property}-left`, `${property}-right`],
      my: [`${property}-top`, `${property}-bottom`],
      mt: [`${property}-top`],
      mr: [`${property}-right`],
      mb: [`${property}-bottom`],
      ml: [`${property}-left`]
    }[type];
    return sides.map((side) => `${side}: ${value};`).join(" ");
  }

  const sizeMatch = className.match(/^(w|h|min-w|min-h|max-w|max-h)-(.+)$/);
  if (sizeMatch) {
    const [, type, rawValue] = sizeMatch;
    const value = sizeValue(rawValue);
    if (!value) return null;
    const property = {
      w: "width",
      h: "height",
      "min-w": "min-width",
      "min-h": "min-height",
      "max-w": "max-width",
      "max-h": "max-height"
    }[type];
    return `${property}: ${value};`;
  }

  const textMatch = className.match(/^text-\[(.+)]$/);
  if (textMatch) {
    const value = arbitraryValue(`[${textMatch[1]}]`);
    return value ? `font-size: ${value};` : null;
  }

  const gridColumns = className.match(/^grid-cols-(\d+)$/);
  if (gridColumns) return `grid-template-columns: repeat(${gridColumns[1]}, minmax(0, 1fr));`;

  const gridRows = className.match(/^grid-rows-(\d+)$/);
  if (gridRows) return `grid-template-rows: repeat(${gridRows[1]}, minmax(0, 1fr));`;

  const span = className.match(/^(col|row)-span-(\d+)$/);
  if (span) return `grid-${span[1]}: span ${span[2]} / span ${span[2]};`;

  if (className === "col-span-full") return "grid-column: 1 / -1;";
  if (className === "row-span-full") return "grid-row: 1 / -1;";
  if (className === "grid-cols-none") return "grid-template-columns: none;";
  if (className === "grid-rows-none") return "grid-template-rows: none;";

  const opacity = className.match(/^opacity-(\d+)$/);
  if (opacity) return `opacity: ${Number(opacity[1]) / 100};`;

  const borderWidth = className.match(/^border(?:-([trblxy]))?-(\d+)$/);
  if (borderWidth) {
    const width = `${borderWidth[2]}px`;
    const sides = {
      x: ["border-left-width", "border-right-width"],
      y: ["border-top-width", "border-bottom-width"],
      t: ["border-top-width"],
      r: ["border-right-width"],
      b: ["border-bottom-width"],
      l: ["border-left-width"]
    }[borderWidth[1]] || ["border-width"];
    return sides.map((side) => `${side}: ${width}; border-style: solid;`).join(" ");
  }

  if (/^border(?:-[trblxy])?$/.test(className)) {
    const side = className.split("-")[1];
    const sides = {
      x: ["border-left-width", "border-right-width"],
      y: ["border-top-width", "border-bottom-width"],
      t: ["border-top-width"],
      r: ["border-right-width"],
      b: ["border-bottom-width"],
      l: ["border-left-width"]
    }[side] || ["border-width"];
    return sides.map((item) => `${item}: 1px; border-style: solid;`).join(" ");
  }

  const rounded = className.match(/^rounded(?:-(none|sm|md|lg|xl|2xl|3xl|full))?$/);
  if (rounded) {
    const radii = { none: "0", sm: "0.125rem", undefined: "0.25rem", md: "0.375rem", lg: "0.5rem", xl: "0.75rem", "2xl": "1rem", "3xl": "1.5rem", full: "9999px" };
    return `border-radius: ${radii[rounded[1]]};`;
  }

  const colorMatch = className.match(/^(text|bg|border)-\[(.+)]$/);
  if (colorMatch) {
    const [, type, value] = colorMatch;
    const safeValue = arbitraryValue(`[${value}]`);
    if (!safeValue) return null;
    const property = type === "text" ? "color" : type === "bg" ? "background-color" : "border-color";
    return `${property}: ${safeValue};`;
  }

  const roundedMatch = className.match(/^rounded-\[(.+)]$/);
  if (roundedMatch) {
    const value = arbitraryValue(`[${roundedMatch[1]}]`);
    return value ? `border-radius: ${value};` : null;
  }

  const scale = className.match(/^scale-(\d+)$/);
  if (scale) return `transform: scale(${Number(scale[1]) / 100});`;

  const rotate = className.match(/^rotate-(\d+)$/);
  if (rotate) return `transform: rotate(${rotate[1]}deg);`;

  const translate = className.match(/^translate-([xy])-(.+)$/);
  if (translate) {
    const value = sizeValue(translate[2]);
    if (!value) return null;
    return translate[1] === "x" ? `transform: translateX(${value});` : `transform: translateY(${value});`;
  }

  return null;
}

function runtimeRulesForClasses(classes) {
  const rules = {};
  for (const className of classes) {
    const rule = buildRuleForClass(className);
    if (rule) rules[className] = rule;
  }
  return rules;
}

const utilityConflicts = new Map();

for (const names of [
  ["block", "inline-block", "inline", "flex", "inline-flex", "grid", "hidden"],
  ["relative", "absolute", "fixed", "sticky"],
  ["overflow-hidden", "overflow-auto"],
  ["flex-row", "flex-col"],
  ["flex-wrap"],
  ["items-start", "items-center", "items-end", "items-stretch"],
  ["justify-start", "justify-center", "justify-between", "justify-end"],
  ["gap-1", "gap-2", "gap-3", "gap-4", "gap-6", "gap-8"],
  ["p-0", "p-1", "p-2", "p-3", "p-4", "p-6", "p-8"],
  ["px-2", "px-3", "px-4"],
  ["py-1", "py-2", "py-3"],
  ["m-0", "m-auto"],
  ["mt-2", "mt-4"],
  ["mb-2", "mb-4"],
  ["w-full", "w-auto", "w-fit", "w-screen"],
  ["h-full", "h-auto", "h-screen"],
  ["max-w-sm", "max-w-md", "max-w-lg", "max-w-xl", "max-w-2xl"],
  ["text-xs", "text-sm", "text-base", "text-lg", "text-xl"],
  ["font-normal", "font-medium", "font-semibold", "font-bold"],
  ["text-left", "text-center", "text-right"],
  ["leading-tight", "leading-normal"],
  ["text-slate-900", "text-white", "text-red-600", "text-blue-600", "text-emerald-600"],
  ["bg-white", "bg-slate-100", "bg-slate-900", "bg-red-500", "bg-blue-500", "bg-emerald-500"],
  ["border", "border-0", "border-2"],
  ["rounded-none", "rounded", "rounded-md", "rounded-lg", "rounded-full"],
  ["shadow", "shadow-md", "shadow-lg"]
]) {
  for (const name of names) {
    utilityConflicts.set(name, new Set(names));
  }
}

function classConflictKey(className) {
  if (/^-?p(x|y|t|r|b|l)?-/.test(className)) return className.match(/^-?p(x|y|t|r|b|l)?-/)[0].replace(/-$/, "");
  if (/^-?m(x|y|t|r|b|l)?-/.test(className)) return className.match(/^-?m(x|y|t|r|b|l)?-/)[0].replace(/-$/, "");
  if (/^(w|h|min-w|min-h|max-w|max-h)-/.test(className)) return className.match(/^(w|h|min-w|min-h|max-w|max-h)-/)[1];
  if (/^rounded($|-)/.test(className)) return "rounded";
  if (/^shadow($|-)/.test(className)) return "shadow";
  if (/^border-\[/.test(className) || /^border-(slate|red|blue)-/.test(className)) return "border-color";
  if (/^bg-/.test(className)) return "background-color";
  if (/^text-\[/.test(className)) {
    return /^text-\[(#|rgb|hsl|oklch|var\()/.test(className) ? "text-color" : "text-size";
  }
  if (/^text-(xs|sm|base|lg|xl|2xl|3xl)$/.test(className)) return "text-size";
  if (/^text-/.test(className)) return "text-color";
  if (/^font-/.test(className)) return "font-weight";
  if (/^leading-/.test(className)) return "line-height";
  if (/^tracking-/.test(className)) return "letter-spacing";
  if (/^opacity-/.test(className)) return "opacity";
  if (/^(block|inline-block|inline|flex|inline-flex|grid|hidden)$/.test(className)) return "display";
  if (/^(static|relative|absolute|fixed|sticky)$/.test(className)) return "position";
  if (/^overflow-/.test(className)) return "overflow";
  if (/^z-/.test(className)) return "z-index";
  if (/^gap-/.test(className)) return "gap";
  if (/^items-/.test(className)) return "align-items";
  if (/^justify-/.test(className)) return "justify-content";
  if (/^grid-cols-/.test(className)) return "grid-template-columns";
  if (/^col-span-/.test(className)) return "grid-column";
  return null;
}

/* Tailwind v4 default breakpoints. A page can override them with --breakpoint-*
   theme variables, which the panel reads from the inspected document. */
const defaultBreakpoints = [
  { name: "sm", min: 640 },
  { name: "md", min: 768 },
  { name: "lg", min: 1024 },
  { name: "xl", min: 1280 },
  { name: "2xl", min: 1536 }
];

/* Splits "md:hover:bg-[color:var(--x)]" into its variants and its utility.
   Colons inside brackets or parentheses belong to the value, not to a variant. */
function splitClassVariants(className) {
  const text = String(className || "");
  const variants = [];
  let depth = 0;
  let start = 0;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === "[" || character === "(") depth += 1;
    else if (character === "]" || character === ")") depth -= 1;
    else if (character === ":" && depth === 0) {
      variants.push(text.slice(start, index));
      start = index + 1;
    }
  }

  return { variants, utility: text.slice(start) };
}

function lengthToPx(value, rootFontSize = 16) {
  const match = String(value || "").trim().match(/^(-?\d*\.?\d+)(px|rem|em)?$/);
  if (!match) return null;
  const number = Number(match[1]);
  if (!Number.isFinite(number) || number < 0) return null;
  return match[2] && match[2] !== "px" ? number * rootFontSize : number;
}

function parseBreakpointList(entries, rootFontSize = 16) {
  const parsed = [];
  const seen = new Set();

  for (const [name, value] of entries || []) {
    if (!/^[a-z0-9-]{1,16}$/i.test(String(name)) || seen.has(name)) continue;
    const min = lengthToPx(value, rootFontSize);
    if (min === null || min <= 0) continue;
    seen.add(name);
    parsed.push({ name: String(name), min });
  }

  if (parsed.length === 0) return defaultBreakpoints;
  return parsed.sort((left, right) => left.min - right.min);
}

/* Width variants only: named ("md"), max variants ("max-md"), and arbitrary
   ranges ("min-[900px]"). Anything else is a state variant such as hover. */
function variantWidthRange(variant, breakpoints = defaultBreakpoints) {
  const named = breakpoints.find((item) => item.name === variant);
  if (named) return { min: named.min, max: Infinity };

  if (variant.startsWith("max-")) {
    const upper = breakpoints.find((item) => item.name === variant.slice(4));
    if (upper) return { min: 0, max: upper.min };
  }

  const arbitrary = variant.match(/^(min|max)-\[(.+)]$/);
  if (arbitrary) {
    const edge = lengthToPx(arbitrary[2]);
    if (edge === null) return null;
    return arbitrary[1] === "min" ? { min: edge, max: Infinity } : { min: 0, max: edge };
  }

  return null;
}

function classWidthProfile(className, breakpoints = defaultBreakpoints) {
  const { variants, utility } = splitClassVariants(className);
  const widthVariants = [];
  const stateVariants = [];
  let min = 0;
  let max = Infinity;

  for (const variant of variants) {
    const range = variantWidthRange(variant, breakpoints);
    if (!range) {
      stateVariants.push(variant);
      continue;
    }
    widthVariants.push(variant);
    min = Math.max(min, range.min);
    max = Math.min(max, range.max);
  }

  return { className, utility, variants, widthVariants, stateVariants, min, max };
}

function classAppliesAtWidth(className, width, breakpoints = defaultBreakpoints) {
  const profile = classWidthProfile(className, breakpoints);
  return width >= profile.min && width < profile.max;
}

/* Tailwind emits base rules first, then min-width media queries ascending, then
   max-width media queries descending. Later rules win, so a higher rank wins. */
function cascadeRank(profile) {
  if (profile.min > 0) return 10000000 + profile.min;
  if (profile.max < Infinity) return 20000000 - profile.max;
  return 0;
}

function overrideKey(utility) {
  const key = classConflictKey(utility);
  if (key !== null) return key;
  const group = utilityConflicts.get(utility);
  if (group) return `group:${[...group][0]}`;
  return `exact:${utility}`;
}

function breakpointAtWidth(width, breakpoints = defaultBreakpoints) {
  let current = "base";
  for (const item of breakpoints) {
    if (width >= item.min) current = item.name;
  }
  return current;
}

function previewWidthForBreakpoint(name, breakpoints = defaultBreakpoints) {
  if (name === "base") return Math.max(0, (breakpoints[0]?.min || 640) - 1);
  const match = breakpoints.find((item) => item.name === name);
  return match ? match.min : 0;
}

function widthRangeLabel(profile) {
  const from = Math.round(profile.min);
  const to = Math.round(profile.max);
  if (profile.min > 0 && profile.max < Infinity) return `${from}px to ${to - 1}px`;
  if (profile.min > 0) return `${from}px and up`;
  if (profile.max < Infinity) return `below ${to}px`;
  return "every width";
}

/* Reports, for one viewport width, which classes apply, which are shadowed by a
   later breakpoint, and which only exist at other widths. */
function analyzeClasses(classes, width, breakpoints = defaultBreakpoints) {
  const entries = classes.map((className, index) => {
    const profile = classWidthProfile(className, breakpoints);
    return {
      ...profile,
      index,
      rank: cascadeRank(profile),
      key: overrideKey(profile.utility),
      applies: width >= profile.min && width < profile.max
    };
  });

  const winners = new Map();
  for (const entry of entries) {
    if (!entry.applies || entry.stateVariants.length > 0) continue;
    const current = winners.get(entry.key);
    if (!current || entry.rank > current.rank || (entry.rank === current.rank && entry.index > current.index)) {
      winners.set(entry.key, entry);
    }
  }

  return entries.map((entry) => {
    let status = "active";
    let overriddenBy = "";

    if (!entry.applies) {
      status = "inactive";
    } else if (entry.stateVariants.length > 0) {
      status = "conditional";
    } else {
      const winner = winners.get(entry.key);
      if (winner && winner !== entry) {
        status = "overridden";
        overriddenBy = winner.className;
      }
    }

    return {
      className: entry.className,
      utility: entry.utility,
      variants: entry.variants,
      widthVariants: entry.widthVariants,
      stateVariants: entry.stateVariants,
      min: entry.min,
      max: entry.max,
      status,
      overriddenBy,
      range: widthRangeLabel(entry)
    };
  });
}

/* Fallback styling for responsive classes when the bundled compiler is not
   ready. Media conditions are built from numbers, never from page text. */
function runtimeMediaRulesForClasses(classes, breakpoints = defaultBreakpoints) {
  const rules = [];

  for (const className of classes) {
    const profile = classWidthProfile(className, breakpoints);
    if (profile.widthVariants.length === 0 || profile.stateVariants.length > 0) continue;

    const body = buildRuleForClass(profile.utility);
    if (!body) continue;

    const conditions = [];
    if (profile.min > 0) conditions.push(`(min-width: ${Math.round(profile.min)}px)`);
    if (profile.max < Infinity) conditions.push(`(max-width: ${Math.round(profile.max) - 0.02}px)`);
    if (conditions.length === 0) continue;

    rules.push({ media: conditions.join(" and "), name: className, body });
  }

  return rules;
}

/* Two classes only fight when they carry the same variants, so md:px-4 can sit
   next to px-2 while still replacing md:px-6. */
function classesConflict(existingClass, nextClass) {
  const existing = splitClassVariants(existingClass);
  const next = splitClassVariants(nextClass);
  if (existing.variants.join(":") !== next.variants.join(":")) return false;

  const fixed = utilityConflicts.get(next.utility);
  if (fixed?.has(existing.utility)) return true;

  const nextKey = classConflictKey(next.utility);
  return nextKey !== null && classConflictKey(existing.utility) === nextKey;
}

const state = {
  target: null,
  classes: [],
  utilityView: "essentials",
  compilerReady: false,
  compileRequestId: 0,
  breakpoints: defaultBreakpoints,
  viewportWidth: null,
  followViewport: true,
  selectedBreakpoint: "base"
};

const els = {
  classInput: document.getElementById("classInput"),
  classSuggestions: document.getElementById("classSuggestions"),
  addClass: document.getElementById("addClass"),
  prefixBadge: document.getElementById("prefixBadge"),
  classEntry: document.getElementById("classEntry"),
  breakpointBar: document.getElementById("breakpointBar"),
  breakpointSummary: document.getElementById("breakpointSummary"),
  viewportBadge: document.getElementById("viewportBadge"),
  targetName: document.getElementById("targetName"),
  targetMeta: document.getElementById("targetMeta"),
  refresh: document.getElementById("refresh"),
  classList: document.getElementById("classList"),
  copyClasses: document.getElementById("copyClasses"),
  essentialsView: document.getElementById("essentialsView"),
  allView: document.getElementById("allView"),
  filterInput: document.getElementById("filterInput"),
  utilityGroups: document.getElementById("utilityGroups"),
  tailwindCompiler: document.getElementById("tailwindCompiler")
};

const essentialUtilities = {
  Layout: ["block", "inline-block", "flex", "inline-flex", "grid", "hidden", "relative", "absolute", "sticky", "overflow-hidden", "overflow-auto", "z-10", "z-50"],
  Position: ["inset-0", "top-0", "right-0", "bottom-0", "left-0", "top-4", "right-4", "bottom-4", "left-4"],
  Flex: ["flex-row", "flex-col", "flex-wrap", "flex-1", "items-start", "items-center", "items-end", "justify-start", "justify-center", "justify-between", "justify-end", "gap-2", "gap-4", "gap-6"],
  Grid: ["grid-cols-1", "grid-cols-2", "grid-cols-3", "grid-cols-4", "grid-cols-12", "col-span-1", "col-span-2", "col-span-full", "place-items-center"],
  Spacing: ["p-0", "p-2", "p-3", "p-4", "p-6", "px-2", "px-3", "px-4", "px-6", "py-1", "py-2", "py-3", "m-0", "m-auto", "mx-auto", "mt-2", "mt-4", "mb-2", "mb-4", "p-[18px]", "px-[24px]"],
  Sizing: ["w-auto", "w-full", "w-screen", "w-1/2", "w-1/3", "w-2/3", "w-fit", "h-auto", "h-full", "h-screen", "min-w-0", "max-w-sm", "max-w-md", "max-w-lg", "max-w-xl", "max-w-2xl", "w-[320px]"],
  Typography: ["text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl", "font-normal", "font-medium", "font-semibold", "font-bold", "text-left", "text-center", "text-right", "leading-tight", "leading-normal", "text-[22px]"],
  Color: ["text-slate-500", "text-slate-700", "text-slate-900", "text-white", "text-black", "text-red-600", "text-blue-600", "text-emerald-600", "bg-transparent", "bg-white", "bg-slate-100", "bg-slate-900", "bg-red-500", "bg-blue-500", "bg-emerald-500", "bg-[#111827]"],
  Border: ["border", "border-0", "border-2", "border-slate-200", "border-slate-400", "rounded-none", "rounded", "rounded-md", "rounded-lg", "rounded-xl", "rounded-full", "rounded-[10px]", "shadow-sm", "shadow", "shadow-md", "shadow-lg", "shadow-none"],
  Effects: ["opacity-0", "opacity-25", "opacity-50", "opacity-75", "opacity-100", "cursor-pointer", "select-none", "pointer-events-none"],
  Transforms: ["scale-95", "scale-100", "scale-105", "rotate-0", "rotate-45", "rotate-90", "translate-x-1", "translate-y-1", "translate-x-4", "translate-y-4"],
  Interactivity: ["cursor-auto", "cursor-default", "cursor-pointer", "cursor-not-allowed", "select-none", "select-text", "pointer-events-none", "pointer-events-auto", "resize", "scroll-smooth"]
};

let activeSuggestionIndex = 0;
let currentSuggestions = [];
let viewportTimer = 0;

/* The panel either follows the inspected viewport or previews one breakpoint. */
function activeBreakpointName() {
  if (state.followViewport && state.viewportWidth !== null) {
    return breakpointAtWidth(state.viewportWidth, state.breakpoints);
  }
  return state.selectedBreakpoint;
}

function activeWidth() {
  if (state.followViewport && state.viewportWidth !== null) return state.viewportWidth;
  return previewWidthForBreakpoint(activeBreakpointName(), state.breakpoints);
}

function scopePrefix() {
  const name = activeBreakpointName();
  return name === "base" ? "" : `${name}:`;
}

/* New classes land in the breakpoint being viewed unless they already name one. */
function scopedToken(token) {
  const prefix = scopePrefix();
  if (!prefix) return token;
  const { variants } = splitClassVariants(token);
  if (variants.some((variant) => variantWidthRange(variant, state.breakpoints))) return token;
  return `${prefix}${token}`;
}

function normalizeClassList(value) {
  return [...new Set(String(value || "").split(/\s+/).map((item) => item.trim()).filter(Boolean))];
}

function currentInputToken() {
  const parts = els.classInput.value.split(/\s+/);
  return parts[parts.length - 1]?.trim() || "";
}

function replaceCurrentInputToken(value) {
  const raw = els.classInput.value;
  const prefix = raw.endsWith(" ") ? raw : raw.replace(/[^\s]*$/, "");
  els.classInput.value = `${prefix}${value}`;
}

function completeSuggestion(value, shouldAdd = false) {
  replaceCurrentInputToken(value);
  hideSuggestions();

  if (shouldAdd) {
    addClassToken(els.classInput.value);
    els.classInput.value = "";
    return;
  }

  els.classInput.focus();
}

function templateSuggestions(token) {
  const templates = [
    ["w-", "w-[320px]", "Custom"],
    ["h-", "h-[240px]", "Custom"],
    ["min-w-", "min-w-[120px]", "Custom"],
    ["max-w-", "max-w-[640px]", "Custom"],
    ["p-", "p-[18px]", "Custom"],
    ["px-", "px-[24px]", "Custom"],
    ["py-", "py-[12px]", "Custom"],
    ["m-", "m-[18px]", "Custom"],
    ["mt-", "mt-[24px]", "Custom"],
    ["text-", "text-[22px]", "Custom"],
    ["bg-", "bg-[#111827]", "Custom"],
    ["border-", "border-[#d1d5db]", "Custom"],
    ["rounded-", "rounded-[10px]", "Custom"]
  ];

  return templates
    .filter(([prefix, name]) => token.length >= 2 && (prefix.startsWith(token) || name.startsWith(token)))
    .map(([, name, group]) => ({ name, group }));
}

function hideSuggestions() {
  currentSuggestions = [];
  activeSuggestionIndex = 0;
  els.classSuggestions.hidden = true;
  els.classSuggestions.innerHTML = "";
  els.classInput.setAttribute("aria-expanded", "false");
}

function renderSuggestions() {
  /* Variants the user typed stay put; the catalog is searched by utility. */
  const typed = splitClassVariants(currentInputToken());
  const variantPrefix = typed.variants.length > 0 ? `${typed.variants.join(":")}:` : "";
  const token = typed.utility.toLowerCase();

  if (!token) {
    hideSuggestions();
    return;
  }

  const taken = (name) => state.classes.includes(scopedToken(`${variantPrefix}${name}`));

  currentSuggestions = utilityCatalog
    .filter((item) => item.name.toLowerCase().includes(token) && !taken(item.name))
    .sort((a, b) => {
      const aStarts = a.name.toLowerCase().startsWith(token);
      const bStarts = b.name.toLowerCase().startsWith(token);
      if (aStarts !== bStarts) return aStarts ? -1 : 1;
      return a.name.localeCompare(b.name);
    })
    .slice(0, 8);

  for (const suggestion of templateSuggestions(token)) {
    if (!taken(suggestion.name) && !currentSuggestions.some((item) => item.name === suggestion.name)) {
      currentSuggestions.push(suggestion);
    }
  }

  currentSuggestions = currentSuggestions
    .slice(0, 10)
    .map((item) => ({ ...item, completion: `${variantPrefix}${item.name}` }));

  if (currentSuggestions.length === 0) {
    hideSuggestions();
    return;
  }

  activeSuggestionIndex = Math.min(activeSuggestionIndex, currentSuggestions.length - 1);
  els.classSuggestions.innerHTML = "";

  currentSuggestions.forEach((item, index) => {
    const option = document.createElement("div");
    option.className = `suggestion${index === activeSuggestionIndex ? " active" : ""}`;
    option.role = "option";
    option.setAttribute("aria-selected", index === activeSuggestionIndex ? "true" : "false");

    const completion = item.completion;

    const name = document.createElement("div");
    name.className = "suggestion-name";
    name.textContent = completion;

    const group = document.createElement("div");
    group.className = "suggestion-group";
    group.textContent = item.group;

    option.append(name, group);
    option.addEventListener("mousedown", (event) => {
      event.preventDefault();
      completeSuggestion(completion, true);
    });

    els.classSuggestions.append(option);
  });

  els.classSuggestions.hidden = false;
  els.classInput.setAttribute("aria-expanded", "true");
}

function classString() {
  return state.classes.join(" ");
}

function evaluateOnSelection(expression, callback) {
  chrome.devtools.inspectedWindow.eval(expression, (result, exception) => {
    if (exception) {
      callback(null, exception);
      return;
    }
    callback(result, null);
  });
}

function readSelection() {
  evaluateOnSelection(`(() => {
    const el = $0;
    if (!el || el.nodeType !== Node.ELEMENT_NODE) return null;
    const id = el.id ? "#" + el.id : "";
    const attrs = Array.from(el.attributes || []).reduce((all, attr) => {
      all[attr.name] = attr.value;
      return all;
    }, {});
    return {
      tag: el.tagName.toLowerCase(),
      id,
      className: el.getAttribute("class") || "",
      attrs,
      display: getComputedStyle(el).display
    };
  })()`, (result, exception) => {
    if (exception) {
      setStatus("Could not inspect the selected element.", exception.description || exception.value || "");
      return;
    }

    state.target = result;
    state.classes = normalizeClassList(result?.className);
    render();
  });
}

/* Reads the inspected viewport and, when the page is on Tailwind v4, its
   --breakpoint-* theme variables so the bar matches that project. */
function readViewport() {
  evaluateOnSelection(`(() => {
    const styles = getComputedStyle(document.documentElement);
    const entries = [];
    const seen = new Set();
    const add = (name, value) => {
      const trimmed = String(value || "").trim();
      if (!trimmed || seen.has(name)) return;
      seen.add(name);
      entries.push([name, trimmed]);
    };
    for (const property of Array.from(styles)) {
      if (property.indexOf("--breakpoint-") === 0) add(property.slice(13), styles.getPropertyValue(property));
    }
    for (const name of ["sm", "md", "lg", "xl", "2xl"]) {
      add(name, styles.getPropertyValue("--breakpoint-" + name));
    }
    return {
      width: window.innerWidth,
      rootFontSize: parseFloat(styles.fontSize) || 16,
      entries
    };
  })()`, (result, exception) => {
    if (exception || !result) return;

    const breakpoints = parseBreakpointList(result.entries, result.rootFontSize);
    const changed =
      result.width !== state.viewportWidth ||
      JSON.stringify(breakpoints) !== JSON.stringify(state.breakpoints);

    state.viewportWidth = result.width;
    state.breakpoints = breakpoints;
    if (changed) render();
  });
}

function watchViewport() {
  clearInterval(viewportTimer);
  readViewport();
  viewportTimer = setInterval(() => {
    if (!document.hidden) readViewport();
  }, 1000);
}

function applyClasses(compiledCss = "") {
  const next = JSON.stringify(classString());
  const rules = JSON.stringify(runtimeRulesForClasses(state.classes));
  const mediaRules = JSON.stringify(runtimeMediaRulesForClasses(state.classes, state.breakpoints));
  const compiled = JSON.stringify(compiledCss);
  evaluateOnSelection(`(() => {
    const el = $0;
    if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
    const rules = ${rules};
    const mediaRules = ${mediaRules};
    const scopeAttr = "data-tailwind-inspector-lab-target";
    const scopeValue = "active";
    const scoped = (name, body) => "[" + scopeAttr + "='" + scopeValue + "']." + CSS.escape(name) + "{" + body + "}";
    const css = [
      Object.entries(rules).map(([name, body]) => scoped(name, body)).join("\\n"),
      mediaRules.map((rule) => "@media " + rule.media + "{" + scoped(rule.name, rule.body) + "}").join("\\n")
    ].filter(Boolean).join("\\n");
    let style = document.getElementById("tailwind-inspector-lab-runtime");
    if (!style) {
      style = document.createElement("style");
      style.id = "tailwind-inspector-lab-runtime";
      document.documentElement.appendChild(style);
    }
    style.textContent = ${compiled} || css;
    document.querySelectorAll("[" + scopeAttr + "]").forEach((node) => {
      if (node !== el) node.removeAttribute(scopeAttr);
    });
    el.setAttribute(scopeAttr, scopeValue);
    const next = ${next};
    if (next) el.setAttribute("class", next);
    else el.removeAttribute("class");
    return true;
  })()`, (result, exception) => {
    if (exception || !result) {
      setStatus("Could not update the selected element.", exception?.description || "");
      return;
    }
    readSelection();
  });
}

function compileAndApplyClasses() {
  const requestId = ++state.compileRequestId;
  const compilerWindow = els.tailwindCompiler.contentWindow;

  if (!state.compilerReady || !compilerWindow) {
    applyClasses();
    return;
  }

  const fallbackTimer = setTimeout(() => {
    window.removeEventListener("message", receiveCompilation);
    if (requestId === state.compileRequestId) applyClasses();
  }, 1500);

  const receiveCompilation = (event) => {
    if (
      event.source !== compilerWindow ||
      event.origin !== location.origin ||
      event.data?.source !== "tailwind-inspector-lab-compiler" ||
      event.data.requestId !== requestId
    ) {
      return;
    }

    window.removeEventListener("message", receiveCompilation);
    clearTimeout(fallbackTimer);
    if (requestId === state.compileRequestId) applyClasses(event.data.css);
  };

  window.addEventListener("message", receiveCompilation);
  compilerWindow.postMessage({
    source: "tailwind-inspector-lab-panel",
    requestId,
    classes: state.classes
  }, location.origin);
}

function addClassToken(token) {
  const tokens = normalizeClassList(token).map(scopedToken);
  if (tokens.length === 0) return;
  if (!state.target) {
    setStatus("No element selected", "Select an element in the Elements panel before editing classes.");
    return;
  }

  if (tokens.some((item) => item.length > 256)) {
    setStatus("Class name is too long", "Class names must be 256 characters or fewer.");
    return;
  }

  const nextClasses = [...state.classes];

  for (const item of tokens) {
    for (let index = nextClasses.length - 1; index >= 0; index -= 1) {
      if (classesConflict(nextClasses[index], item)) {
        nextClasses.splice(index, 1);
      }
    }
    nextClasses.push(item);
  }

  state.classes = normalizeClassList(nextClasses.join(" "));
  compileAndApplyClasses();
}

function removeClassToken(token) {
  if (!state.target) return;
  state.classes = state.classes.filter((item) => item !== token);
  compileAndApplyClasses();
}

function toggleUtility(token) {
  const scoped = scopedToken(token);
  if (state.classes.includes(scoped)) {
    removeClassToken(scoped);
    return;
  }
  addClassToken(token);
}

function setStatus(title, detail) {
  state.target = null;
  state.classes = [];
  els.targetName.textContent = title;
  els.targetMeta.textContent = detail || "Select an element in the Elements panel.";
  renderBreakpoints();
  renderClasses();
  renderUtilities();
  updateControlState();
}

function renderTarget() {
  if (!state.target) {
    els.targetName.textContent = "No element selected";
    els.targetMeta.textContent = "Select an element in the Elements panel.";
    return;
  }

  const label = `${state.target.tag}${state.target.id || ""}`;
  els.targetName.textContent = label;
  els.targetMeta.textContent = `${state.target.display || "element"} · ${state.classes.length} class${state.classes.length === 1 ? "" : "es"}`;
}

function currentAnalysis() {
  return analyzeClasses(state.classes, activeWidth(), state.breakpoints);
}

function breakpointLabel(name) {
  return name === "base" ? "base" : name;
}

function chipTitle(entry, label) {
  if (entry.status === "inactive") return `${entry.className} applies ${entry.range}, so not at ${label}.`;
  if (entry.status === "overridden") return `${entry.className} is overridden by ${entry.overriddenBy} at ${label}.`;
  if (entry.status === "conditional") return `${entry.className} needs ${entry.stateVariants.join(", ")} at ${label}.`;
  return `${entry.className} applies at ${label}.`;
}

function renderClasses(analysis = currentAnalysis()) {
  els.classList.innerHTML = "";
  els.classList.classList.toggle("empty", state.classes.length === 0);

  if (state.classes.length === 0) {
    els.classList.textContent = "No classes yet.";
    return;
  }

  const label = breakpointLabel(activeBreakpointName());

  for (const entry of analysis) {
    const token = entry.className;
    const chip = document.createElement("div");
    chip.className = "chip";
    chip.dataset.status = entry.status;
    chip.title = chipTitle(entry, label);

    const text = document.createElement("span");
    if (entry.variants.length > 0) {
      const variant = document.createElement("span");
      variant.className = "chip-variant";
      variant.textContent = `${entry.variants.join(":")}:`;
      text.append(variant);
    }
    text.append(entry.utility);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.title = `Remove ${token}`;
    remove.textContent = "x";
    remove.addEventListener("click", () => removeClassToken(token));

    chip.append(text, remove);
    els.classList.append(chip);
  }
}

function renderBreakpoints(analysis = currentAnalysis()) {
  const active = activeBreakpointName();
  const live = state.viewportWidth === null ? null : breakpointAtWidth(state.viewportWidth, state.breakpoints);
  const smallest = state.breakpoints[0]?.min || 640;

  els.breakpointBar.innerHTML = "";

  for (const item of [{ name: "base", min: 0 }, ...state.breakpoints]) {
    const isLive = item.name === live;
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", item.name === active ? "true" : "false");
    button.className = `breakpoint${item.name === active ? " active" : ""}${isLive ? " live" : ""}`;
    button.textContent = item.name;
    button.title = item.name === "base"
      ? `Base styles, below ${smallest}px${isLive ? " — current viewport" : ""}`
      : `${item.name}: ${item.min}px and up${isLive ? " — current viewport" : ""}`;
    button.addEventListener("click", () => selectBreakpoint(item.name));
    els.breakpointBar.append(button);
  }

  els.viewportBadge.textContent = state.viewportWidth === null ? "viewport ?" : `${state.viewportWidth}px · ${live}`;
  els.viewportBadge.classList.toggle("following", state.followViewport);
  els.viewportBadge.title = state.followViewport
    ? "Following the inspected viewport. Resize the page or use device mode to move between breakpoints."
    : "Previewing another breakpoint. Click to follow the inspected viewport again.";

  const counts = { active: 0, conditional: 0, overridden: 0, inactive: 0 };
  for (const entry of analysis) counts[entry.status] += 1;

  const parts = [`${counts.active} active`];
  if (counts.conditional > 0) parts.push(`${counts.conditional} state-only`);
  if (counts.overridden > 0) parts.push(`${counts.overridden} overridden`);
  if (counts.inactive > 0) parts.push(`${counts.inactive} at other widths`);

  const lead = state.followViewport
    ? `Live at ${breakpointLabel(active)}`
    : `Previewing ${breakpointLabel(active)} at ${activeWidth()}px`;
  els.breakpointSummary.textContent = state.classes.length > 0 ? `${lead} — ${parts.join(", ")}` : lead;
}

function selectBreakpoint(name) {
  const live = state.viewportWidth === null ? null : breakpointAtWidth(state.viewportWidth, state.breakpoints);
  state.selectedBreakpoint = name;
  state.followViewport = name === live;
  render();
}

function followViewport() {
  state.followViewport = true;
  render();
}

/* Utilities that already apply at this width through a smaller breakpoint, so
   the grid can show inherited state instead of looking empty. */
function inheritedUtilities(analysis) {
  const prefix = scopePrefix();
  const inherited = new Map();

  for (const entry of analysis) {
    if (entry.status !== "active") continue;
    if (entry.className === `${prefix}${entry.utility}`) continue;
    inherited.set(entry.utility, entry.className);
  }

  return inherited;
}

function renderUtilities(analysis = currentAnalysis()) {
  const filter = els.filterInput.value.trim().toLowerCase();
  const inherited = inheritedUtilities(analysis);
  const byClass = new Map(analysis.map((entry) => [entry.className, entry]));
  els.utilityGroups.innerHTML = "";

  for (const group of utilityGroups) {
    let source = group.utilities;

    if (!filter && state.utilityView === "essentials") {
      const essentials = essentialUtilities[group.title] || [];
      const activeInGroup = group.utilities.filter((item) => state.classes.includes(scopedToken(item)));
      source = [...new Set([...activeInGroup, ...essentials])];
    }

    const utilities = source.filter((item) => item.toLowerCase().includes(filter));
    if (utilities.length === 0) continue;

    const groupEl = document.createElement("section");
    groupEl.className = "group";

    const title = document.createElement("div");
    title.className = "group-title";
    title.textContent = group.title;
    title.dataset.count = filter || state.utilityView === "all" ? String(utilities.length) : "curated";

    const grid = document.createElement("div");
    grid.className = "utility-grid";

    for (const utility of utilities) {
      const scoped = scopedToken(utility);
      const isActive = state.classes.includes(scoped);
      const source = isActive ? "" : inherited.get(utility) || "";
      const shadowedBy = isActive ? byClass.get(scoped)?.overriddenBy || "" : "";
      const button = document.createElement("button");
      button.type = "button";
      button.className = `utility${isActive ? " active" : ""}${source ? " inherited" : ""}${shadowedBy ? " shadowed" : ""}`;
      button.textContent = utility;
      button.title = shadowedBy
        ? `${scoped} is overridden by ${shadowedBy} here. Click to remove it.`
        : isActive
          ? `Remove ${scoped}`
          : source
            ? `Already applied here by ${source}. Add ${scoped} to override it.`
            : `Add ${scoped}`;
      button.addEventListener("click", () => toggleUtility(utility));
      grid.append(button);
    }

    groupEl.append(title, grid);
    els.utilityGroups.append(groupEl);
  }

  if (!els.utilityGroups.children.length) {
    const empty = document.createElement("div");
    empty.className = "status";
    empty.textContent = "No utilities match the filter.";
    els.utilityGroups.append(empty);
  }
}

function render() {
  const analysis = currentAnalysis();
  renderTarget();
  renderBreakpoints(analysis);
  renderClasses(analysis);
  renderUtilities(analysis);
  updateControlState();
}

function updateControlState() {
  const disabled = !state.target;
  els.classInput.disabled = disabled;
  els.addClass.disabled = disabled;
  els.copyClasses.disabled = disabled;

  const prefix = scopePrefix();
  els.prefixBadge.hidden = prefix === "";
  els.prefixBadge.textContent = prefix;
  els.classInput.placeholder = prefix ? `Add class, e.g. ${prefix}px-4` : "Add class, e.g. px-4";
  els.classInput.style.paddingLeft = prefix ? `${els.prefixBadge.offsetWidth + 14}px` : "";
}

function setUtilityView(view) {
  state.utilityView = view;
  els.essentialsView.classList.toggle("active", view === "essentials");
  els.allView.classList.toggle("active", view === "all");
  els.essentialsView.setAttribute("aria-selected", view === "essentials" ? "true" : "false");
  els.allView.setAttribute("aria-selected", view === "all" ? "true" : "false");
  renderUtilities();
}

els.addClass.addEventListener("click", () => {
  addClassToken(els.classInput.value);
  els.classInput.value = "";
  hideSuggestions();
  els.classInput.focus();
});

els.classInput.addEventListener("keydown", (event) => {
  if ((event.key === "Tab" || event.key === "Enter") && currentSuggestions.length > 0) {
    event.preventDefault();
    completeSuggestion(currentSuggestions[activeSuggestionIndex].completion, event.key === "Enter");
    return;
  }

  if (event.key === "ArrowDown" && currentSuggestions.length > 0) {
    event.preventDefault();
    activeSuggestionIndex = (activeSuggestionIndex + 1) % currentSuggestions.length;
    renderSuggestions();
    return;
  }

  if (event.key === "ArrowUp" && currentSuggestions.length > 0) {
    event.preventDefault();
    activeSuggestionIndex = (activeSuggestionIndex - 1 + currentSuggestions.length) % currentSuggestions.length;
    renderSuggestions();
    return;
  }

  if (event.key === "Escape") {
    hideSuggestions();
    return;
  }

  if (event.key === "Enter") {
    event.preventDefault();
    els.addClass.click();
  }
});

els.classInput.addEventListener("input", () => {
  activeSuggestionIndex = 0;
  renderSuggestions();
});

els.classInput.addEventListener("blur", () => {
  setTimeout(hideSuggestions, 80);
});

els.refresh.addEventListener("click", () => {
  readViewport();
  readSelection();
});

els.viewportBadge.addEventListener("click", followViewport);
els.essentialsView.addEventListener("click", () => setUtilityView("essentials"));
els.allView.addEventListener("click", () => setUtilityView("all"));
els.filterInput.addEventListener("input", () => {
  renderUtilities();
});

els.copyClasses.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(classString());
    els.copyClasses.textContent = "Copied";
    setTimeout(() => {
      els.copyClasses.textContent = "Copy";
    }, 900);
  } catch {
    els.copyClasses.textContent = "Failed";
    setTimeout(() => {
      els.copyClasses.textContent = "Copy";
    }, 900);
  }
});

window.addEventListener("message", (event) => {
  if (
    event.source === els.tailwindCompiler.contentWindow &&
    event.origin === location.origin &&
    event.data?.source === "tailwind-inspector-lab-compiler-ready"
  ) {
    state.compilerReady = true;
  }
});

chrome.devtools.panels.elements.onSelectionChanged.addListener(readSelection);
chrome.devtools.network.onNavigated.addListener(watchViewport);
watchViewport();
readSelection();
