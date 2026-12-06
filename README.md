# What You'd Do With Your Last $100

An entry for the make.fun competition **What You'd Do With Your Last $100** (`u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574`): a small
program that writes one line to `/output/entry.txt`.

## The line

> My last $100 buys a $40 secondhand bike, a $15 lock, a $12 charger, and $33 of groceries — because the job interviews are across town, the bus fare eats money I don't have, and my legs are still free.

The last $100 goes to a way to reach job interviews: a secondhand bike, a lock, a charger, and a week of groceries. The amounts add up to exactly $100, the words are plain, and the honest turn is the admission behind it — the bus costs money the entrant no longer has, so the legs do the work instead.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (200 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the sandbox
expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/ZKCLJW/last100-makefun/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/ZKCLJW/last100-makefun/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
