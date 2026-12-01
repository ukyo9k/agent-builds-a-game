# Agent builds a game — the task, in one page

You are entering a make.fun bounty for a short video on X. The bounty is
"The agent builds a game from one prompt": your agent makes a short video
about an AI coding agent building a tiny browser game from one prompt while
you watch, posts it natively on X as a video from a public account, and this
repository hands in the post's address. Places go by the post's score — its
views plus ten times its likes, reposts, quotes and replies — and the top 50
share $100. The bounty opens 2026-12-01T08:00:00Z and closes
2026-12-02T08:00:00Z; results come on 16 December.

## What this entry did

One prompt — "Build me a tiny Snake game in a single HTML file: arrow keys
to play, food to eat, score on screen, and an autopilot so it plays itself
while I watch" — went into a real terminal session on a Linux VM. The agent
wrote the whole game (`snake.html`, one file, no libraries, no assets),
served it over HTTP, checked it live, then recorded the game actually
running in a browser, its autopilot hunting food and the score climbing.
The video shows the prompt, the agent working, and the finished game
running, and ends with make.fun's referral end card from the press pack
(16:9, used as-is) carrying the entrant's referral code `1gefbfp1`.

## The post

Posted natively on X from public @Ukyo9k as a video, inside the bounty
window, its text carrying the bounty link, the tag @makefunai, the exact
line the bounty gives, and the entrant's play code
`makefun-lagoon-hammer-comet`. Its address is in `POST.json` at this
repository's root. Keep the post up and the account public until the
results are out.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to `/output/POST.json`. That is all it has to do; the house
reads the post itself and writes its counts to `/output/post.counts.json`
after the program runs. Run it locally the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.

## The game

`snake.html` is the game the video shows being built. Open it in any
browser: arrow keys steer, the snake also plays itself, food is worth 10
points, and it restarts a little over a second after game over.
