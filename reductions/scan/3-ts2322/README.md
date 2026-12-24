# Reproduction of TS2322

Run these commands in this folder.

```sh
npm ci --ignore-scripts
npx tsc --noEmit --pretty false --noUnusedLocals false --noUnusedParameters false -p tsconfig.json
```

Expected failure:

```text
src/app/sitemap.ts(7,3): error TS2322: Type '{ url: URL; }[]' is not assignable to type 'SitemapFile'.
  Type '{ url: URL; }' is not assignable to type '{ url: string; lastModified?: string | Date | undefined; changeFrequency?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never" | undefined; priority?: number | undefined; alternates?: { ...; } | undefined; images?: string[] | undefined; videos?: Videos[] | undefined; }'.
    Types of property 'url' are incompatible.
      Type 'URL' is not assignable to type 'string'.
```

These dependencies were removed from `package.json` because the failure does not need them: @mdx-js/loader, @mdx-js/react, @next/mdx, @solar-icons/react, framer-motion, lenis, react, react-dom, remark-gfm, @tailwindcss/postcss, @tailwindcss/typography, @types/mdx, @types/node, @types/react, @types/react-dom, chalk, tailwindcss, vitest.

Found with TypeScript 5.9.3 and Node.js 24.22.1.

**Status** · Verified twice in a clean directory with the original project's installed packages. A fresh install was not tested.
