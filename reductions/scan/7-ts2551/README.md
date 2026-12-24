# Reproduction of TS2551

Run these commands in this folder.

```sh
npm ci --ignore-scripts
npx tsc --noEmit --pretty false --noUnusedLocals false --noUnusedParameters false -p tsconfig.json
```

Expected failure:

```text
src/components/content/pager.tsx(19,27): error TS2551: Property 'titel' does not exist on type 'ContentItem'. Did you mean 'title'?
```

These dependencies were removed from `package.json` because the failure does not need them: @mdx-js/loader, @mdx-js/react, @next/mdx, framer-motion, lenis, react, react-dom, remark-gfm, @tailwindcss/postcss, @tailwindcss/typography, @types/mdx, @types/node, @types/react, @types/react-dom, chalk, tailwindcss, vitest.

Found with TypeScript 5.9.3 and Node.js 24.22.1.

**Status** · Verified twice in a clean directory with the original project's installed packages. A fresh install was not tested.
