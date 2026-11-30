# The World in One Day — Sunday 29 November 2026

[![Bounty](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![Rank](https://make.fun/badge/news-image-20261129/nrmnsdr95/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![Reward](https://make.fun/badge/news-image-20261129/nrmnsdr95/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

Entry for the [news-image-20261129](https://make.fun/bounty/news-image-20261129) bounty ("Sum up 29 November's world news in one image").

## Overview

A `1024x1024` editorial broadsheet summarizing **44 verified stories** across **13 regions** with **13 drawn SVG scenes** and a hero Spanish election hemicycle & stacked seat chart, all strictly verified from **Sunday 29 November 2026** (UTC).

## Files

- `broadsheet.html` — Self-contained HTML/CSS/SVG editorial broadsheet layout (`1024x1024`).
- `render.mjs` — Headless Chrome renderer producing `entry.png` (`1024x1024`, `<= 1 MiB`).
- `entry.png` — Pre-rendered competition image.
- `main.ts` — Node 22 entrypoint deterministically copying `entry.png` to `${MAKEFUN_OUTPUT_DIR || '/output'}/entry.png` with zero network access.

## Usage

```bash
# Re-render entry.png from broadsheet.html
node render.mjs

# Run deterministic entrypoint
MAKEFUN_OUTPUT_DIR=out node main.ts
```
