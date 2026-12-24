# Reproduction of a build error

Run these commands in this folder.

```sh
npm ci --ignore-scripts
npm run build:search
```

Expected failure:

```text
[MISSING_EXPORT] "formatCount" is not exported by "embed/search/format.js".
```

These dependencies were removed from `package.json` because the failure does not need them: @mdx-js/loader, @mdx-js/react, @next/mdx, @solar-icons/react, framer-motion, lenis, next, react, react-dom, remark-gfm, @tailwindcss/postcss, @tailwindcss/typography, @types/mdx, @types/node, @types/react, @types/react-dom, chalk, tailwindcss, typescript.

Found with Node.js 24.22.1.

**Status** · Verified twice in a clean directory with the original project's installed packages. A fresh install was not tested.
