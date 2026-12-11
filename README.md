[![make.fun · boost-x-daily-20261210-2000](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/dhaniseptiawan/makefun-boost-x2/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/dhaniseptiawan/makefun-boost-x2/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)

# Boost make.fun's newest posts on X — entry

Bounty page: https://make.fun/bounty/boost-x-daily-20261210-2000

## The entry

4 quote posts from X account [@Azkaawy9l](https://x.com/Azkaawy9l), each
quoting a different post from the @makefunai pool (pool floor:
https://x.com/makefunai/status/2130517402744131860). Each quote carries
make.fun / @makefunai and the play code `makefun-sundae-wharf-shrub` in
its own words, and the quoted @makefunai post was liked from the same
account before submission. The posts stay public, and the likes stay,
until the results are out.

The list of the 4 posts is in `POSTS.json` at the repository root.

## How to run

`main.ts` (Node 22, standard library only) validates `POSTS.json`
(object with key `"posts"`, 1–4 URLs matching
`https://x.com/<handle>/status/<numeric id>`) and copies it to
`$MAKEFUN_OUTPUT_DIR/POSTS.json`:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints the output path and exits 0. Nothing this program writes is
scored — the house reads `POSTS.json` from the repository and the
posts' reposts, quotes and likes from X.
