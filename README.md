[![make.fun · u-anii-rapid-btc-call-sprint-5befcdb8](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/hajilok/u-anii-rapid-btc-call-sprint-5befcdb8/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/hajilok/u-anii-rapid-btc-call-sprint-5befcdb8/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?ref=41fw6r6c)

# Rapid BTC Call Sprint

Entry for the [make.fun](https://make.fun/r/41fw6r6c) **Rapid BTC Call Sprint** (`u-anii-rapid-btc-call-sprint-5befcdb8`).

## Overview

`main.ts` deterministically writes a single-line Bitcoin market call (<= 160 UTF-8 characters) to `/output/entry.txt` with zero external dependencies or network calls.

## Local Verification

```bash
MAKEFUN_OUTPUT_DIR=/tmp/btc-call-out node main.ts
cat /tmp/btc-call-out/entry.txt
```
