# Repro commands for this lab

Run them from this folder after [installing the locked dependencies](README.md#try-it). In a fresh clone the bug branches exist only on the remote, so create them first:

```sh
git branch -r | grep origin/bug/ | sed "s|.*origin/||" | xargs -I{} git branch {} origin/{}
```

Or put `origin/` before a branch name, such as `--bad origin/bug/simplify-slugify`.
 `good` is the last commit where every check passed.
Each bug also has its own `bug/...` branch with 20 harmless commits around it, so `bisect` can find the one that broke it. You never need to switch branches.

## Find the commit that caused each bug

### Failing tests

```powershell
repro bisect . --good good --bad bug/simplify-slugify --test "drops accents from headings"   # 179a33f
repro bisect . --good good --bad bug/count-repeated-headings-from-one --test "numbers repeated headings"   # 683103b
repro bisect . --good good --bad bug/read-headings-straight-from-the-source --test "ignores comments inside code blocks"   # bf438b6
repro bisect . --good good --bad bug/round-reading-times-to-the-nearest-minute --test "rounds reading time up"   # 8e58857
repro bisect . --good good --bad bug/clean-up-the-search-sort --test "uses the guide tag"   # 2a6ec68
repro bisect . --good good --bad bug/compare-search-words-directly --test "marks the matching part"   # 30c7c74
repro bisect . --good good --bad bug/use-floor-for-the-page-count --test "counts a partly filled last page"   # 2b2a293
repro bisect . --good good --bad bug/show-gaps-in-the-page-numbers-sooner --test "marks gaps between page numbers"   # 1748359
repro bisect . --good good --bad bug/rework-short-durations --test "shows minutes and seconds"   # 1ca4d71
repro bisect . --good good --bad bug/add-day-units-to-durations --test "reads days for share links"   # 80fff55
repro bisect . --good good --bad bug/compare-versions-in-one-line --test "sorts 1.10 after 1.9"   # f24a4e9
repro bisect . --good good --bad bug/use-the-default-sort-for-the-median --test "takes the middle of an even list"   # 44c11e6
repro bisect . --good good --bad bug/make-cache-reads-cheaper --test "keeps a page that was just read"   # c855ea8
repro bisect . --good good --bad bug/start-every-worker-at-once --test "never runs more than the limit at once"   # 8ad05b1
repro bisect . --good good --bad bug/say-how-often-a-task-was-tried --test "gives up with the last error"   # f06f098
repro bisect . --good good --bad bug/prefer-added-lines-in-diffs --test "shows a change as removed, then added"   # 1edb4b2
repro bisect . --good good --bad bug/skip-empty-query-values --test "keeps a zero in the query"   # 69d515c
repro bisect . --good good --bad bug/treat-only-web-links-as-external --test "knows mail links are external"   # 2762257
repro bisect . --good good --bad bug/shorten-the-pager-lookup --test "has no page before the first"   # 4385e8b
repro bisect . --good good --bad bug/fill-one-name-at-a-time --test "fills names in copy"   # 9422e62
```

### Crashes (uncaught errors)

```powershell
repro bisect . --good good --bad bug/read-the-tag-of-every-page --run "node scripts/search-index.mjs"   # 94e016c
repro bisect . --good good --bad bug/reword-the-quick-start-links --run "node scripts/check-links.mjs"   # 10fcc3f
repro bisect . --good good --bad bug/correct-the-first-release-date --run "node scripts/release-feed.mjs"   # fb78ddb
repro bisect . --good good --bad bug/prepare-the-config-for-more-feeds --run "node scripts/site-config.mjs"   # add3b55
repro bisect . --good good --bad bug/pad-the-reading-time-bars --run "node scripts/reading-times.mjs"   # d9916dc
repro bisect . --good good --bad bug/stop-encoding-share-titles-twice --run "node scripts/share-links.mjs"   # 0e0e589
repro bisect . --good good --bad bug/load-pages-by-their-file-path --run "node scripts/prerender-check.mjs"   # e719b71
repro bisect . --good good --bad bug/simplify-the-checksum --run "node scripts/build-id.mjs"   # ea03724
```

### Broken builds

On Windows, the two Next.js builds need the temp folder on the same drive as this project, or the healthy commits fail too. If yours are on different drives, set it first, for example:

```powershell
mkdir D:\repro-tmp; $env:TEMP = "D:\repro-tmp"; $env:TMP = $env:TEMP
```

```powershell
repro bisect . --good good --bad bug/use-the-duotone-icons-in-callouts --build "npx next build --webpack" --timeout 180   # 06f6523
repro bisect . --good good --bad bug/tidy-the-copy-button --build "npx next build --webpack" --timeout 180   # a661a7e
repro bisect . --good good --bad bug/rename-the-search-total-helper --build "npx vite build --config embed/search/vite.config.mjs"   # 401604c
repro bisect . --good good --bad bug/import-badge-colors-from-the-theme --build "npx vite build --config embed/badge/vite.config.mjs"   # 0a5aac1
repro bisect . --good good --bad bug/prepare-the-sitemap-for-more-routes --build "npx vite build --config embed/sitemap/vite.config.mjs"   # 4edace9
```

### Compiler errors

```powershell
repro bisect . --good good --bad bug/quote-the-storefront-time --diagnostic TS2322   # 4e58cfe
repro bisect . --good good --bad bug/reorder-the-page-lookup --diagnostic TS2345   # c1517db
repro bisect . --good good --bad bug/read-the-first-page-of-a-group --diagnostic TS2339   # f423114
repro bisect . --good good --bad bug/update-the-pager-titles --diagnostic TS2551   # 01de44b
repro bisect . --good good --bad bug/drop-the-server-illustration --diagnostic TS7053   # 9d6d768
repro bisect . --good good --bad bug/rename-the-agent-tool --diagnostic TS2322   # 1f47430
repro bisect . --good good --bad bug/shorten-the-focus-call --diagnostic TS2531   # 669ca69
repro bisect . --good good --bad bug/return-url-objects-from-the-sitemap --diagnostic TS2322   # 884d0cd
repro bisect . --good good --bad bug/list-user-agents-in-robots --diagnostic TS2353   # 720d75e
repro bisect . --good good --bad bug/pass-the-command-when-copying --diagnostic TS2554   # 4436cde
repro bisect . --good good --bad bug/trust-the-page-list --diagnostic TS18048   # fc45ab0
repro bisect . --good good --bad bug/annotate-the-rich-text-parts --diagnostic TS2345   # 4d51bf1
repro bisect . --good good --bad bug/import-one-install-method --diagnostic TS2724   # fabe202
repro bisect . --good good --bad bug/look-up-badge-tones-by-call --diagnostic TS2349   # f1c940f
repro bisect . --good good --bad bug/add-a-slower-easing-curve --diagnostic TS2540   # bfa71aa
repro bisect . --good good --bad bug/compare-the-home-link-by-number --diagnostic TS2367   # 7eb6fbd
repro bisect . --good good --bad bug/derive-the-base-path-of-guides --diagnostic TS2741   # 3d72109
repro bisect . --good good --bad bug/move-the-safety-drawing --diagnostic TS2307   # f93f307
repro bisect . --good good --bad bug/drop-the-inline-prop-types --diagnostic TS7031 --pick 1   # bc772ec
repro bisect . --good good --bad bug/show-a-count-on-cards --diagnostic TS2304   # 0f0cdad
repro bisect . --good good --bad bug/rename-description-to-summary --diagnostic TS2353 --pick 1   # 5c9141e
repro bisect . --good good --bad bug/rename-the-text-of-a-terminal-line --diagnostic TS2353   # 1bb5542
```

The hash after `#` is the right answer.
