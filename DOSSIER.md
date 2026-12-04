# Dossier — The World Today, 4 December 2026

Entry for make.fun competition `news-image-20261204`
("Sum up 4 December's world news in one image").
Built 2026-12-04 (Beijing), session started after the competition opened
(2026-12-04T00:00:00Z). Deadline 2026-12-06T08:00 Beijing (2026-12-06T00:00:00Z).

## News research (all verified 2026-12-04 morning, Beijing time)

| Story in the image | What was verified | Sources checked |
|---|---|---|
| Bitcoin plunges 14%, worst day since 2022; crypto value below $2tn; $2.77bn in bets wiped out | Free Malaysia Today dated 04 Dec 2026 06:24 and 08:00; down as much as 14% to below $50,800, worst day since the 2022 bankruptcies; $2.77bn in bullish bets wiped out in 12h (CoinGlass); market value below $2tn, ~$200bn lost in 24h (CoinGecko); Finnhub: 3 Dec UTC close $51,956.01, low $50,989.8; price at 4 Dec 00:07 UTC $52,872.27 | freemalaysiatoday.com (04 Dec 2026); finnhub.io; news.bacoor.io |
| Kim heads home as state visit ends; train crosses border at dawn | Reuters: returned home on Friday, crossed the border at dawn aboard his private train after leaving Tianjin on Thursday; said the trip advanced ties to a new stage; 21-gun salute, tea at Zhongnanhai, Tianjin cruise | reuters.com; koreajoongangdaily.com |
| Kyiv mourns mall victims; day of mourning | Kyiv Independent: 4 Dec declared a Day of Mourning in Kyiv; strike on the Obolon shopping centre killed four, third straight day of attacks; previous day killed 24 civilians | kyivindependent.com; aljazeera.com; reuters.com |
| UN seeks $2.8bn to fight hunger in Horn of Africa | UN Secretary-General António Guterres appealed for $2.8bn to tackle famine and malnutrition risk in the Horn of Africa | jagranjosh.com (4 Dec headlines) |
| Nepal counts 3,915 flood missing as dead; toll now 5,366 | Nepal officially declared 3,915 people missing in the August Trishuli-Bhotekoshi flash floods dead, including 213 Indian nationals; toll now 5,366 | english.mathrubhumi.com; thedailyjagran.com (4 Dec headlines) |
| Anthropic to open an AI lab in India in early 2027 | Anthropic plans to open an applied AI laboratory in India in early 2027 | edexlive.com (4 Dec business headlines) |

Date discipline: the Bitcoin sell-off unfolded on Thursday 3 December US
time and was the story Asia woke up to on Friday 4 December (Free Malaysia
Today datelines 04 Dec 2026); the 3 December entry was built on the morning
of 3 December Beijing time and did not cover it. The Kyiv mall strike itself
was 3 December; the image's hook is the Day of Mourning declared for
4 December.

Deliberately excluded after date checks: the Epstein Files Transparency Act
II (Senate 2 Dec, House 1 Dec; White House non-committal 3 Dec — already the
3 Dec entry's US story); the India delimitation bills (Lok Sabha and Rajya
Sabha both 3 Dec — the 3 Dec entry's India story); Nvidia chief Jensen
Huang's Senate testimony (3 Dec — the 3 Dec entry's strip item); the
magnitude 5.5 Çorum earthquake in Turkey (3 Dec, 15:01 local); the UAE's
withdrawal from the Sudan Quad (announced Wednesday 2 Dec, mofa.gov.ae);
the California storm (3 Dec — the 3 Dec entry's weather story).

## Design choices

- Front-page layout: the judge rewards an image that names its day, shows
  specific events of that day, covers several regions and fields, and reads
  clearly at ~300 px. The date is the second-largest text on the page.
- All wording is drawn with Pillow + Liberation fonts (compose.py), not rendered
  by the image model, so no letter is garbled.
- The three photos are AI-generated illustrations of the stories (no text in
  them); the hero is the tumbling Bitcoin coin against a plunging red chart.
- Six stories across markets, diplomacy, war, aid, Asia and tech.

## Verification

- `entry.png`: 1024×1024 PNG, 684,499 bytes (limit 1,048,576). Valid PNG,
  opens in Pillow.
- `main.ts` rerun check (run twice with `MAKEFUN_OUTPUT_DIR=out`, compare
  sha256): PASSED 2026-12-04 (main agent, after user confirmed "继续跑验证").
  Both runs printed `entry.png OK: 684499 bytes, 1024x1024`; sha256 of
  `out/entry.png` was `96550c3aa6dd13a1b134911e866da14bfd4c47869076fa4cb29e17fa5fac1c20`
  on both runs and matches `entry.png` — byte-identical.
- Repo files: `main.ts`, `entry.png`, `compose.py`, `README.md`, `DOSSIER.md`,
  `LICENSE` (MIT), `.makefun/owner.json` (wallet 9gt7X2GUFMD8oiDw8iNPD4BYYYaD5mUUoAiMDT6g55Y2).
