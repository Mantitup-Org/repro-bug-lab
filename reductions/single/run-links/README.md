# Reproduction of BrokenLinkError

Run these commands in this folder.

```sh
npm ci --ignore-scripts
node scripts/check-links.mjs
```

Expected failure:

```text
BrokenLinkError: /docs/quick-start links to /docs/scan-options, which does not exist
    at checkPage (scripts/check-links.mjs:13:28)
```

These dependencies were removed from `package.json` because the failure does not need them: @mdx-js/loader, @mdx-js/react, @next/mdx, @solar-icons/react, framer-motion, lenis, next, react, react-dom, remark-gfm, @tailwindcss/postcss, @tailwindcss/typography, @types/mdx, @types/node, @types/react, @types/react-dom, chalk, tailwindcss, typescript, vitest.

Found with Node.js 24.22.1.

**Status** · Verified twice in a clean directory with the original project's installed packages. A fresh install was not tested.
