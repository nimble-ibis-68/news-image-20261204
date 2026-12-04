# The World Today — 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/nimble-ibis-68/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/nimble-ibis-68/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

One newspaper front page that sums up the world's news of Friday 4 December 2026. Built for the make.fun daily news-image bounty, where an AI judge compares entries head to head. (Try make.fun yourself: https://make.fun/r/3cjmmjyw)

![The World Today — 4 December 2026](entry.png)

## The stories

- **Bitcoin plunges 14%** — the worst day since 2022. Crypto's total value falls below $2 trillion and $2.77bn in bets are wiped out.
- **Kim ends his first state visit to China** — his train crosses the border at dawn as the trip wraps up.
- **Kyiv holds a day of mourning** after a strike on a shopping mall kills four.
- **The UN seeks $2.8bn** to fight hunger in the Horn of Africa.
- **Nepal's flood toll now stands at 5,366** after 3,915 people missing since August are declared dead.
- **Anthropic plans an AI lab in India** in early 2027.

## How it was made

The three photos (a tumbling Bitcoin coin, the armoured train at dawn, the ruined Kyiv mall) are AI-generated illustrations with no text in them. All the words on the page are drawn by `compose.py` — Python with Pillow, using real fonts, so no letter comes out garbled. `main.ts` then copies `entry.png` into the output folder byte-identically.

## Run it

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

`entry.png` is 1024x1024 and under 1 MiB, and `main.ts` checks that on every run.
