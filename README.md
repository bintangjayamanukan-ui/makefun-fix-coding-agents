# One Sentence That Fixes Coding Agents

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22-green.svg)](https://nodejs.org/)
[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/bintangjayamanukan-ui/makefun-fix-coding-agents/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/bintangjayamanukan-ui/makefun-fix-coding-agents/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

A tiny program that writes one system-prompt line for AI coding agents — under 200 characters, targeting a real failure mode — to `/output/entry.txt`.

Built as an entry for the [make.fun](https://make.fun) bounty **"One Sentence That Fixes Coding Agents"** ($2 in USDC, judged by pairwise comparison against the judge brief: on subject, precise enough to paste into a system prompt or CLAUDE.md unchanged, closes a loop the agent would otherwise skip, and short enough to remember and act on).

## The sentence

> Never call an API, function, or flag you have not verified in this codebase or its docs — if you cannot verify it, stop and say so instead of inventing it.

(155 characters. It targets hallucinated APIs: the agent must verify a call against the codebase or its docs, and if it cannot verify it, it must stop and say so instead of inventing it.)

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node.js 22 or later (TypeScript runs natively). The program validates the line (1–200 characters, a single line, no double spaces) and creates `/output` if it does not exist yet.

## License

MIT — see [LICENSE](LICENSE).
