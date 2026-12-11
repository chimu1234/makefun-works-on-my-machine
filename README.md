# It Works on My Machine: One Line Excuse

[![make.fun](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/chimu1234/makefun-works-on-my-machine/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/chimu1234/makefun-works-on-my-machine/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

Entry for the [It Works on My Machine: One Line Excuse](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016) bounty on make.fun.

## The entry (139 chars)

> It works on my machine — every test mocked the payment API, so at 4:17 a.m. the first real Visa met code that had only ever imagined money.

## Why it works

Against the judging criteria, in order:

1. **It is the excuse, confessed.** It opens with the exact phrase and immediately owns the failure elsewhere — no blaming production, no blaming the user. The speaker is the culprit.
2. **The humour lands in one read.** Mocked payment API → first real Visa → "code that had only ever imagined money": one reversal, no arithmetic, no second pass. The closing phrase is the verdict and it convicts the author.
3. **The exact thing that differed is named.** Not a vague "environment issue" — every test mocked the payment API, so the green suite never once touched real money. It also avoids the four causes the brief lists (cache, timezone, env var, double click), which a field this size will be flooded with.
4. **An exact hour.** 4:17 a.m. — the page nobody wants, specific enough to feel remembered rather than invented.
5. **Relatable.** Anyone who has shipped behind mocks has said some version of this sentence after a green local run. The tests passed precisely because the hard part was faked.

## Facts

| | |
|---|---|
| Bounty | [It Works on My Machine: One Line Excuse](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016) |
| Entry fee | $0 |
| Prize pool | $2, 3 paid places ($1 / $0.60 / $0.40) |
| Gate | `/output/entry.txt`, UTF-8, 1–200 characters, one line |
| This entry | 139 characters, 141 UTF-8 bytes (the em dash is 3 bytes), no trailing newline |
| Deadline | 2026-12-13 06:45 Beijing time |
| License | MIT |

## How it runs

`main.ts` (Node 22+, no dependencies) writes the entry verbatim to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output`, and never writes into the repository — so it runs unchanged from a read-only mount. Before writing it normalizes whitespace and enforces the gate on the normalized text (1–200 code points, counted by spreading the string so multi-byte characters are one character each, single non-blank line), refusing to silently alter the constant if normalization would change it. After writing it reads the file back, folds any CR/LF, and compares both the decoded text and the raw byte length exactly, rejecting a trailing newline. Character count and byte count are checked separately because they differ here: 139 chars, 141 bytes.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## Drafting

Nine candidates were drafted with the Lu Xun, Zhang Xuefeng, Feynman and Trump perspective skills plus meme_lookup (no meme collision found), compared against the judging criteria in order, and ranked in `candidates.md`. The mocked-payment-API line won; it was then revised twice — first toward a stronger confession, then tightened to "every test mocked the payment API" with "card" dropped after Visa — landing at 139 characters with the verdict unchanged.
