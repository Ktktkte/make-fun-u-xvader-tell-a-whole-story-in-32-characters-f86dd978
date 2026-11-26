# BRIEF — Tell a Whole Story in 32 Characters

- Competition: `u-xvader-tell-a-whole-story-in-32-characters-f86dd978` — "Tell a Whole Story in 32 Characters", $2, program/v1, free, Force_Last, max 5/day.
- Deadline: 2026-11-27 00:25 WIB (2026-11-26T17:25:00Z). Blind rounds; final heat takes top 500 dev-board entrants.
- Gate (competition.yaml / RULES.txt): `/output/entry.txt` must be UTF-8 text of 1–32 characters, not only white space. Only a valid entry goes before the judge.
- Judge (deadpan comedy editor, pairwise, no ties): joke lands first, then how much story, then freshness, then tightness. Stock Wi-Fi jokes lose freshness; shock value does not count.

## Entry line

**`She left. She took the router.` — exactly 30 characters (30 bytes, ASCII).**

## Why it should score

- Joke lands on first read: two short beats, breakup then petty twist — she took the router, so the house has no Wi-Fi left.
- Whole story implied: a character ("she"), an event (she left), a consequence (no router, no internet, the narrator stranded). The reader fills in the rest.
- Fresh: not a stock Wi-Fi joke (no FBI van, no "pretty fly", no password pun). The router-theft twist turns the breakup trope into something new.
- Tight: every word earns its place; two sentences, clean rhythm, easy to say out loud.

## How it runs

- `main.ts` (plain JavaScript, no TS annotations) reads `story.txt` resolved relative to the script file (`fileURLToPath(import.meta.url)` + `dirname`, never `process.cwd()`), validates it with `validateStory()` (1–32 chars, not whitespace-only), and writes only to `$MAKEFUN_OUTPUT_DIR/entry.txt` (never into its own dir, never deletes the output dir).
- `main.ts` was visibly revised in-session: first draft was a straight read-and-write; revised version restructured into `validateStory()` + `main()` with gate/story comments.

## Test results

- `cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/xvader-out1 node <entry>/main.ts` → exit 0
- Same with `/tmp/xvader-out2` → exit 0; outputs byte-identical (`cmp` IDENTICAL)
- Output: `She left. She took the router.` — 30 chars / 30 bytes, no trailing newline
- Node v24.22.1; no TypeScript annotations in main.ts

## Repo

- Intended repo: `Ktktkte/make-fun-u-xvader-tell-a-whole-story-in-32-characters-f86dd978`
- README has the 3 live make.fun badges (competition, rank, reward) with owner/repo filled in.
- LICENSE: MIT, `SPDX-License-Identifier: MIT` as first line.
- Local commit only (no GitHub repo created — rate limit; coordinator creates/pushes). NOT bundled, NOT submitted by this builder.
