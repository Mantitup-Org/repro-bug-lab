# Reproduction of a failing test

Run these commands in this folder.

```sh
npm ci --ignore-scripts
npx vitest run tests/slug.test.ts -t "^slugs > drops accents from headings$"
```

Expected failure:

```text
tests/slug.test.ts > slugs > drops accents from headings
AssertionError: expected 'caf-la-carte' to be 'cafe-a-la-carte' // Object.is equality
```

Found with Vitest 5.1.2 and Node.js 24.22.1.

**Status** · Verified twice in a clean directory with the original project's installed packages. A fresh install was not tested.
