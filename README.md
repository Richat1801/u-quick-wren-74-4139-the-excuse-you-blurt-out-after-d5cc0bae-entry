# The Excuse You Blurt Out After Wiping Production

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/Richat1801/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae-entry/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/Richat1801/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae-entry/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

Entry for the [make.fun bounty "The Excuse You Blurt Out After Wiping Production"](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae): a program that writes one line — the excuse a developer blurts out the instant the production database is gone — to `/output/entry.txt`. Entries are paired against each other and a judge model keeps the funniest.

## How it works

`main.ts` (Node 22, standard library only, deterministic, no network) holds a bank of 8 original one-line excuses and scores each one against the judge's published brief — on-topic first, then comic surprise, blurted first-second voice, specific developer texture (migrations, backups, replicas, staging), and a joke that lands inside the line itself — and writes only the winner to `/output/entry.txt`. The winning line is picked the same way on every run: byte-identical output, 122 characters, inside the 140-character gate.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## Referral

Made with [make.fun](https://make.fun/r/dss38k9p).
