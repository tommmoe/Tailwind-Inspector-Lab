# Tailwind Inspector Lab

[![CI](https://github.com/tommmoe/Tailwind-Inspector-Lab/actions/workflows/ci.yml/badge.svg)](https://github.com/tommmoe/Tailwind-Inspector-Lab/actions/workflows/ci.yml)

A dependency-free Chrome DevTools sidebar for inspecting and editing classes on the currently selected element.

Licensed under the MIT License. The bundled Tailwind compiler retains its own MIT notice in `vendor/TAILWIND-LICENSE.txt`.

## Breakpoints

The **Breakpoint** row shows which Tailwind breakpoint the inspected page is
rendering at right now. The dot marks the live breakpoint and the pill on the
right shows the viewport width; resize the page or use Chrome's device toolbar
to move between breakpoints, and the panel follows.

Selecting another breakpoint previews it without resizing the page. While a
breakpoint is selected:

- Current Classes marks each class as active, overridden by a later breakpoint,
  needing a state such as `hover`, or belonging to another width.
- Utilities highlight what is set at that breakpoint and, more faintly, what it
  inherits from a smaller one.
- New classes are added with that breakpoint's prefix, shown in the input.

Click the viewport pill to follow the live viewport again. Breakpoints come from
the page's `--breakpoint-*` theme variables when it uses Tailwind v4, and from
the v4 defaults otherwise.

## Local development

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Choose **Load unpacked** and select this directory.
4. Open DevTools on a page, select an element, and open **Tailwind Lab** in the Elements sidebar.

The extension changes the selected element's `class` attribute in the inspected page. It compiles Tailwind locally inside an extension-owned iframe, then adds one scoped style element so utilities can be previewed when the page does not already provide matching CSS. No compiler code is loaded from the network.

The bundled compiler is `@tailwindcss/browser` 4.3.1. To refresh the vendored files after installing dependencies:

```sh
npm run vendor
```

## Release checks

Requires Node.js 22 or newer and Google Chrome.

```sh
npm ci
npm run verify
```

The release archive and SHA-256 checksum are written to `release/`. Test that exact archive by unpacking it and loading the unpacked directory in Chrome before submission.

## Automated releases

Push a tag matching the extension version, such as `v0.1.0`, to run the release workflow. It verifies the versions, executes Chrome integration tests, packages the extension, and attaches the ZIP and checksum to a GitHub Release.

Chrome Web Store publishing remains manual until store API credentials are configured.

## Release checklist

- Run `npm run check`.
- Test class add, remove, conflict replacement, filtering, copy, light mode, dark mode, and keyboard navigation.
- Test breakpoint tracking while resizing, breakpoint preview, prefixed adds, and pages with custom `--breakpoint-*` values.
- Test on pages with and without Tailwind CSS, strict CSP, nested frames, and long class lists.
- Confirm the version matches in `manifest.json` and `package.json`.
- Review `PRIVACY.md` and Chrome Web Store privacy disclosures.
- Retain `vendor/TAILWIND-LICENSE.txt` in every distributed archive.
- Capture current store screenshots and promotional artwork.
- Package and smoke-test the exact release archive.
