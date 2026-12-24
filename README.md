# Repro bug lab

A copy of the [Repro](https://github.com/Mantitup-Org/repro) website with 57 bugs added on purpose. It was made to test Repro, a command-line tool that shrinks JavaScript and TypeScript bugs to small projects that still fail the same way.

> [!WARNING]
> This is not the real website. It is broken on purpose: never deploy it.

The [case study](https://repro.mantitup.tech/case-study) shows what Repro found and missed here, and the [technical report](https://repro.mantitup.tech/case-study/paper) explains how it works.

## What is here

| Where | What |
|---|---|
| `good` (tag) | The last commit where every check passes |
| `bug/...` (57 branches) | 20 commits each. One adds a bug, the others are harmless |
| `main` | All the bugs at once |
| [COMMANDS.md](COMMANDS.md) | A Repro command for 55 of the bugs, with the right answer |
| [reductions/](reductions) | What was left after Repro shrank some of them |

The bugs are 22 type errors, 20 failing tests, 10 crashing scripts and 5 broken builds.

## Try it

You need Git and Node.js 24.

```sh
git clone https://github.com/Mantitup-Org/repro-bug-lab.git
cd repro-bug-lab
npm ci --ignore-scripts --legacy-peer-deps=false
npm install --global @mantitup/repro
```

Keep peer dependencies enabled. Vitest and the three widget builds need Vite.
On Windows, set `TEMP` and `TMP` to a folder on the same drive as this clone
before the Next.js checks. See [COMMANDS.md](COMMANDS.md) for an example.

List everything that fails on `main`:

```sh
repro scan .
```

Find the commit that broke the search index:

```sh
repro bisect . --good good --bad origin/bug/read-the-tag-of-every-page --run "node scripts/search-index.mjs"
```

## Two scripts outside the 55 bisect examples

Run these from `main` after installing the locked dependencies.

```sh
node scripts/navigation-tree.mjs
node scripts/release-notes.cjs
```

The first overflows the stack. The exact stack can vary, so Repro may stop
when two checks disagree. The second calls `chalk.green` from CommonJS.
It works with Chalk 4.1.2 and fails with 5.6.2. To check the rollback in a
temporary folder, allow npm downloads with the following command.

```sh
repro dependencies . --from good --run "node scripts/release-notes.cjs" --install --timeout 360
```

## The reductions

The website has 192 source files and 9,244 lines. Each folder below has its own README with the commands to run it.

### Single bugs

Made with `repro reduce`. The first five are the ones in the case study.

| Folder | Failure | What was left |
|---|---|---|
| [build-search](reductions/single/build-search) | Vite build, missing export | 3 files, 2 lines |
| [run-search](reductions/single/run-search) | Crash, undefined value | 3 files, 33 lines |
| [run-links](reductions/single/run-links) | Crash, broken link | 4 files, 51 lines |
| [ts-badge](reductions/single/ts-badge) | TS2349 | 2 files, 20 lines |
| [ts-pager](reductions/single/ts-pager) | TS2551 | 4 files, 67 lines |
| [test-accent](reductions/single/test-accent) | Failing Vitest test | Stopped early, so it is still large |

### A partial scan

Made with `repro scan` on `main`. The scan was stopped partway, so these 22 cover the type errors in `src/app` and `src/components`. TypeScript reports 80 errors on `main` in total, because one bug can cause several. Two of the results barely shrank.

| Folder | Failure | What was left |
|---|---|---|
| [1-ts2339](reductions/scan/1-ts2339) | TS2339 in `page.tsx` | 5 files, 46 lines |
| [2-ts2353](reductions/scan/2-ts2353) | TS2353 in `robots.ts` | 1 file, 7 lines |
| [3-ts2322](reductions/scan/3-ts2322) | TS2322 in `sitemap.ts` | 2 files, 16 lines |
| [4-ts2339](reductions/scan/4-ts2339) | TS2339 in `content-nav.tsx` | 2 files, 8 lines |
| [5-ts18048](reductions/scan/5-ts18048) | TS18048 in `content-page.tsx` | 3 files, 24 lines |
| [6-ts2339](reductions/scan/6-ts2339) | TS2339 in `content-page.tsx` | 3 files, 24 lines |
| [7-ts2551](reductions/scan/7-ts2551) | TS2551 in `pager.tsx` | 4 files, 67 lines |
| [8-ts2307](reductions/scan/8-ts2307) | TS2307 in `safety.tsx` | 1 file, 1 line |
| [9-ts2339](reductions/scan/9-ts2339) | TS2339 in `terminal-preview.tsx` | 4 files, 37 lines |
| [10-ts7053](reductions/scan/10-ts7053) | TS7053 in `tools.tsx` | 117 files, 6,422 lines |
| [11-ts2724](reductions/scan/11-ts2724) | TS2724 in `install-methods.tsx` | 3 files, 9 lines |
| [12-ts2552](reductions/scan/12-ts2552) | TS2552 in `install-methods.tsx` | 1 file, 8 lines |
| [13-ts7006](reductions/scan/13-ts7006) | TS7006 in `install-methods.tsx` | 1 file, 8 lines |
| [14-ts2531](reductions/scan/14-ts2531) | TS2531 in `back-to-top.tsx` | 2 files, 26 lines |
| [15-ts2339](reductions/scan/15-ts2339) | TS2339 in `back-to-top.tsx` | 2 files, 26 lines |
| [16-ts7031](reductions/scan/16-ts7031) | TS7031 in `hide-on-page.tsx` | 1 file, 2 lines |
| [17-ts2367](reductions/scan/17-ts2367) | TS2367 in `nav-link.tsx` | 1 file, 4 lines |
| [18-ts2349](reductions/scan/18-ts2349) | TS2349 in `badge.tsx` | 2 files, 20 lines |
| [19-ts2307](reductions/scan/19-ts2307) | TS2307 in `callout.tsx` | 1 file, 1 line |
| [20-ts2304](reductions/scan/20-ts2304) | TS2304 in `card.tsx` | 1 file, 7 lines |
| [21-ts2554](reductions/scan/21-ts2554) | TS2554 in `command.tsx` | 117 files, 6,384 lines |
| [22-ts2345](reductions/scan/22-ts2345) | TS2345 in `rich-text.tsx` | 2 files, 26 lines |

## License

[AGPL-3.0](LICENSE), the same as Repro.
