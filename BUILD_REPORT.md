# Build report — robot-proof-wave-back (batch49)

Bounty: "Funniest I'm Not a Robot Proof Wins"
(`u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8`), Growth, free
entry, $2, 3 paid places, deadline 10 Dec 2026 07:00 WIB.

## Entry

> Tuesday 08:14, I overenthusiastically reciprocated a stranger waving behind me, maintained stare four interminable seconds, extravagantly scratched my neck, stretched dramatically, permanently boycott that coffeehouse.

- Characters: 218 (gate 1-250; build target 213-250)
- Words: 25 (gate at most 25)
- One sentence, one line, first person.

## Premise and reframe

Social-physical embarrassment, shown through behaviour instead of naming
AI: waving back at a stranger who was waving at the person behind,
committing to the stare for four interminable seconds, then covering with
an extravagant neck scratch and a dramatic stretch. Concrete anchors:
Tuesday, 08:14, four seconds, and a permanent coffeehouse boycott as the
lasting consequence. Reframe: the proof is not a claim of humanity but a
memory still being paid for — no system optimises for avoiding a
coffeehouse forever over one returned wave. Avoids the visible field
premise (barista "enjoy your coffee" / "you too") and stock CAPTCHA /
traffic-light material.

## Files

- `main.ts` — written in two separate write/edit actions; validates the
  single-line, 1-250 character, at most 25 word gate; writes to
  `ENTRY_OUTPUT` (default `/output/entry.txt`); logs character and word
  counts.
- `README.md` — three live make.fun badges (bounty, rank, reward), bounty
  link without referral, entry quoted.
- `LICENSE` — MIT, 2026, bountyprojext.
- `.makefun/owner.json` — claim wallet.

## Test

```sh
ENTRY_OUTPUT=/tmp/entry-robot-wave.txt node --experimental-strip-types main.ts
```

Output: the entry, then `characters: 218 | words: 25`. The written file
is 219 bytes (entry plus trailing newline). Only warning is Node's
module-type notice; exit code 0.

Not submitted; no GitHub repo created, per builder brief.
