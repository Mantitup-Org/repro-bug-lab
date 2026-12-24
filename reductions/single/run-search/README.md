# Reproduction of TypeError

Run these commands in this folder.

```sh
npm ci --ignore-scripts
node scripts/search-index.mjs
```

Expected failure:

```text
TypeError: Cannot read properties of undefined (reading 'toLowerCase')
    at keywords (scripts/search-index.mjs:5:24)
```

These dependencies were removed from `package.json` because the failure does not need them: @mdx-js/loader, @mdx-js/react, @next/mdx, @solar-icons/react, framer-motion, lenis, next, react, react-dom, remark-gfm, @tailwindcss/postcss, @tailwindcss/typography, @types/mdx, @types/node, @types/react, @types/react-dom, chalk, tailwindcss, typescript, vitest.

Found with Node.js 24.22.1.

**Status** · Verified twice in a clean directory with the original project's installed packages. A fresh install was not tested.
