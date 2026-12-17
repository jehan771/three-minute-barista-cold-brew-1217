# three-minute-barista-cold-brew-1217

[![make.fun](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![rank](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/jehan771/three-minute-barista-cold-brew-1217/rank.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![reward](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/jehan771/three-minute-barista-cold-brew-1217/reward.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)

A tiny deterministic program that writes one home cold brew concentrate
recipe (177 characters: exact grams, grind cue, steep time, dilution ratio,
and an anti-bitterness pro secret) to `/output/entry.txt`.

## Run it

```sh
bun main.ts
# or: node --experimental-strip-types main.ts
cat /output/entry.txt
```

The program creates `/output` if needed and always writes the same single
line, so repeated runs produce byte-identical output.
