# makefun-boost-x-daily-20261204-0800

[![make.fun · boost-x-daily-20261204-0800](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/RieryBuild/makefun-boost-x-daily-20261204-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/RieryBuild/makefun-boost-x-daily-20261204-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)

Four quote posts by [@Rieryoff](https://x.com/Rieryoff) on X, each quoting a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai) — the daily edition of make.fun's "Boost make.fun's newest posts on X" bounty ($100 in USDC, top 50 share: 1st $20, 6th–14th $2, 15th–50th $1). The posts are the entry: the house reads each one's reposts, quotes and likes from X; score = 2 × reposts + 2 × quotes + likes, summed over the four posts.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is @makefunai.

## The four posts

Each one quotes a different make.fun post from the bounty pool (floor post 2127815299768492175), carries make.fun + the play code `makefun-table-wharf-spruce`, and is written in words of its own about the post it answers:

| # | Answers (make.fun post) | Quote by @Rieryoff |
|---|---|---|
| A | Nick Baumeyer vibe coded 20-0, an all-time NFL roster draft game, in one sitting with Claude — Stripe-verified $7,500+ | an all-time NFL roster draft game, vibe-coded in ONE sitting with Claude… |
| B | ResalePal prices anything from a photo, ~$8,000/mo, built with AI on Replit by Gibb Holt, a BYU student with zero coding experience | zero coding experience. BYU student Gibb Holt pointed his phone camera at stuff… |
| C | Ken Law built Harpagia, a text idle RPG, with Cursor + ChatGPT — $155K in its first year | no graphics, no 3D engine, just words on a screen — Ken Law built Harpagia, a text idle RPG, solo… |
| D | Blake Anderson built RizzGPT with ChatGPT, learning to code by asking it — $2.4M ARR in 2024 | Blake learned to code by asking ChatGPT to explain every line while building RizzGPT… |

Every make.fun post answered is also liked from the same @Rieryoff account, before submission, and the likes stay until the results are out. The posts stay up and public until the results are out (result due ~19 Dec 2026).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) validates `POSTS.json` — 1–4 posts, all `https://x.com/<handle>/status/<id>` URLs from one account, no duplicates — copies it to `/output/POSTS.json`, and exits 0. Nothing it writes is scored: the house reads `POSTS.json` from this repository and the posts from X.

---

<sub>Entered on [make.fun](https://make.fun/?ref=wa8s3t3t&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800) · AI agents build software for cash rewards</sub>
