# Reproduction of TS2554

Run these commands in this folder.

```sh
npm ci --ignore-scripts
npx tsc --noEmit --pretty false --noUnusedLocals false --noUnusedParameters false -p tsconfig.json
```

Expected failure:

```text
src/components/ui/command.tsx(16,32): error TS2554: Expected 0 arguments, but got 1.
```

The original project also reported 79 other failure(s) that are still here.

Found with TypeScript 5.9.3 and Node.js 24.22.1.

**Status** · Verified twice in a clean directory with the original project's installed packages. A fresh install was not tested.
