# The World Today — 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/nimble-ibis-68/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/nimble-ibis-68/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A one-image summary of the world's news of Friday 4 December 2026, entered
in the make.fun daily news-image bounty
(`news-image-20261204`).

Try make.fun with my referral link: https://make.fun/r/3cjmmjyw

![The World Today — 4 December 2026](entry.png)

## What the image shows

A newspaper front page for **Friday, 4 December 2026**:

- **Lead — Bitcoin plunges 14%.** The cryptocurrency's worst day since 2022,
  after US warnings over quantum-era encryption; crypto market value falls
  below $2 trillion and $2.77bn in bets are wiped out.
- **Diplomacy — Kim heads home.** North Korea's leader ends his first state
  visit to China; his train crosses the border at dawn.
- **War — Kyiv mourns mall victims.** The capital declares a day of mourning
  after a strike on a shopping centre kills four.
- **Aid — UN seeks $2.8bn to fight hunger.** The Secretary-General appeals
  as famine risk grows in the Horn of Africa.
- **Asia — Nepal counts 3,915 flood missing as dead.** The August flood toll
  now stands at 5,366.
- **Also today —** Anthropic to open an AI lab in India in early 2027.

## How it was made

- The three photographs (tumbling Bitcoin coin, the armoured train at dawn,
  the ruined Kyiv shopping mall) were generated with an image model from text
  prompts.
- `compose.py` (Python + Pillow) lays out the front page and draws every word
  with real fonts, so the text is exact — no garbled letters.
- `main.ts` (Node 22, standard library only) copies `entry.png` to
  `/output/entry.png`, byte-identical on every run.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`entry.png` is 1024×1024, under 1 MiB, a whole PNG.
