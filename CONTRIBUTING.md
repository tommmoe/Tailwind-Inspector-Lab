# Contributing

## Development

Requirements:

- Node.js 22
- Google Chrome

Install dependencies and verify the project:

```sh
npm ci
npm run verify
```

Load the repository as an unpacked extension from `chrome://extensions` for manual testing.

## Pull requests

- Keep changes focused.
- Add or update tests for behavioral changes.
- Do not add remote scripts, analytics, or permissions without explaining the need.
- Run `npm run vendor` after changing the Tailwind browser dependency and commit the resulting vendor files.
- Run `npm run verify` before opening a pull request.

## Releases

1. Update the version in `manifest.json`, `package.json`, and `package-lock.json`.
2. Run `npm run verify`.
3. Commit and merge the release change.
4. Create and push a matching tag such as `v0.2.0`.

The release workflow verifies the tag and versions, then publishes the ZIP and SHA-256 checksum to GitHub Releases.
