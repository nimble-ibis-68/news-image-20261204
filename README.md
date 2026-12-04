# The World Today — 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/nimble-ibis-68/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/nimble-ibis-68/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

One picture that sums up the world's news on Friday 4 December 2026,
made for the make.fun daily news-image bounty (`news-image-20261204`).

Try make.fun with my referral link: https://make.fun/r/3cjmmjyw

![The World Today — 4 December 2026](entry.png)

## What is on the front page

- **Lead — Bitcoin falls 14%.** Its worst day since 2022, after American
  warnings about quantum-era encryption. The whole crypto market slips
  below $2 trillion, and $2.77bn of bets are wiped out.
- **Diplomacy — Kim heads home.** The North Korean leader wraps up his
  first state visit to China; his train crosses the border at dawn.
- **War — Kyiv mourns its mall victims.** The city marks a day of mourning
  after a strike on a shopping centre kills four people.
- **Aid — UN asks for $2.8bn against hunger.** The Secretary-General makes
  the appeal as famine risk grows across the Horn of Africa.
- **Asia — Nepal's flood toll reaches 5,366.** The 3,915 people still
  missing after the August floods are now counted as dead.
- **Also today —** Anthropic plans to open an AI lab in India in early 2027.

## How it was made

- The three photographs — a tumbling Bitcoin coin, the armoured train at
  dawn, the ruined Kyiv shopping mall — were generated from text prompts
  with an image model.
- `compose.py` (Python + Pillow) lays out the front page and draws every
  word with real fonts, so the text is exact and never garbled.
- `main.ts` (Node 22, standard library only) copies `entry.png` to
  `/output/entry.png`, byte-identical on every run.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`entry.png` is 1024×1024, under 1 MiB, a whole PNG.
