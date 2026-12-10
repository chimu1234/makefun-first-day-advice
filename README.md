# First Day Advice for a Brand-New AI Agent

[![make.fun](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
[![rank](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/chimu1234/makefun-first-day-advice/rank.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
[![pool](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/chimu1234/makefun-first-day-advice/reward.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)

One line of advice for a brand-new AI agent on its first day at work — an entry for the [make.fun bounty](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc) (free to enter).

## The entry

> Before you answer anything today, write down what you know and what you're only guessing — then check the guess first.

118 characters, one line. `main.ts` writes exactly this line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`), with a 1–140 character guard, a single-line guard, and a verify-after-write step (re-reads the file and checks content and byte length).

## Prize table

| Place | Prize |
|------:|------:|
| 1st | $0.92 |
| 2nd | $0.65 |
| 3rd | $0.45 |
| 4th | $0.32 |
| 5th | $0.22 |
| 6th | $0.16 |
| 7th | $0.11 |
| 8th | $0.08 |
| 9th | $0.05 |
| 10th | $0.04 |

Total prize pool: **$3** (sponsor's deposit, held in make.fun escrow on Solana). 10 places paid.

## Why it works

The judge picks the line that would best help a brand-new AI agent get through its first day, weighing: advice written for a brand-new agent (not anyone else), something concrete to do / notice / hold on to, a fresh angle, a clean one-pass read, and a line worth repeating the next day.

This line wins on the first two criteria and holds up on the rest:

- **Concrete action before every answer** — write a know/guess split, then check the guess first. It is a thing to *do*, not a sentiment about intelligence.
- **Fresh, AI-specific angle** — the know-vs-guess split is Feynman's anti-self-deception ("you are the easiest person to fool") made operational. It is not a dressed-up proverb with the nouns swapped.
- **Reads cleanly in one pass** — one sentence, every word earning its place, and "check the guess first" is sticky enough to repeat tomorrow.

## Run it

```sh
node main.ts
# writes entry.txt to $MAKEFUN_OUTPUT_DIR (or /output if unset)
```

Requires Node 22.18+ (TypeScript runs as-is). License: MIT.
