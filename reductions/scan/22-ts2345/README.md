# Reproduction of TS2345

Run these commands in this folder.

```sh
npm ci --ignore-scripts
npx tsc --noEmit --pretty false --noUnusedLocals false --noUnusedParameters false -p tsconfig.json
```

Expected failure:

```text
src/components/ui/rich-text.tsx(15,32): error TS2345: Argument of type '(part: string, index: string) => Element' is not assignable to parameter of type '(value: string, index: number, array: string[]) => Element'.
  Types of parameters 'index' and 'index' are incompatible.
    Type 'number' is not assignable to type 'string'.
```

These dependencies were removed from `package.json` because the failure does not need them: @mdx-js/loader, @mdx-js/react, @next/mdx, @solar-icons/react, framer-motion, lenis, next, react, react-dom, remark-gfm, @tailwindcss/postcss, @tailwindcss/typography, @types/mdx, @types/node, @types/react, chalk, tailwindcss, vitest.

Found with TypeScript 5.9.3 and Node.js 24.22.1.

**Status** · Verified twice in a clean directory with the original project's installed packages. A fresh install was not tested.
