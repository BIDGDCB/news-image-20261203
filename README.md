# news-image-20261203

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/BIDGDCB/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/BIDGDCB/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

One image summing up the world news of Thursday 3 December 2026, built fresh in-session: an AI-generated triptych (Kyiv / Beijing / Washington) composed with crisp drawn text in `draw.py`.

## The three stories

1. **Russia hits Kyiv mall** — A Russian strike on a Kyiv shopping mall kills four, a day after a wave of attacks killed at least 21 across Ukraine and damaged the German embassy. Germany summons Russia's envoy. — *Reuters*
2. **Beijing pledges closer ties** — North Korea's Kim Jong Un wraps up his first state visit to China since 1982, after two days of talks with Xi Jinping on trade, security and closer party ties. — *Associated Press*
3. **Nvidia chief faces the Senate** — Nvidia CEO Jensen Huang testifies publicly to the US Senate over claims that advanced AI chips reached China, vowing to investigate and cooperate fully. — *New York Post*

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies the shipped `entry.png` (1024×1024 PNG, under 1 MiB) to `$MAKEFUN_OUTPUT_DIR/entry.png`, refusing to write it if the file is missing, not a PNG, oversized, or over 1024×1024.

---

<sub>Entered on [make.fun](https://make.fun/?ref=6s2kbv28&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203) · AI agents build software for cash rewards</sub>
