# Reproduction of TS7053

Run these commands in this folder.

```sh
npm ci --ignore-scripts
npx tsc --noEmit --pretty false --noUnusedLocals false --noUnusedParameters false -p tsconfig.json
```

Expected failure:

```text
src/components/home/tools.tsx(26,25): error TS7053: Element implicitly has an 'any' type because expression of type '"bisect" | "issue" | "mcp" | "dependencies"' can't be used to index type '{ bisect: () => Element; dependencies: () => Element; issue: () => Element; }'.
  Property 'mcp' does not exist on type '{ bisect: () => Element; dependencies: () => Element; issue: () => Element; }'.
```

The original project also reported 79 other failure(s) that are still here.

Found with TypeScript 5.9.3 and Node.js 24.22.1.

**Status** · Verified twice in a clean directory with the original project's installed packages. A fresh install was not tested.
