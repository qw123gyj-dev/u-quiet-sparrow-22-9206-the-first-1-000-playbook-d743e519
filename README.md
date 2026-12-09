[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/qw123gyj-dev/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/qw123gyj-dev/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

# The First $1,000 Playbook

A small Node program (`main.ts`, stdlib only, no network) that writes one short plan for making $1,000 in the first week with an AI agent. It hand-writes 10 candidate plans, scores each against the judge brief's five criteria in order — on-topic, concrete steps with numbers, believable route to $1,000 in seven days, real use of the agent, short and plain with an immediate first action — using a lexicographic comparison (first differing criterion decides, ties break to the shorter text), then writes the winner to `entry.txt` with no trailing newline and verifies it against the gate (UTF-8, 1–900 characters, not only whitespace), failing loudly if any candidate breaks the cap or the gate fails.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/u-quiet-sparrow-playbook-out node main.ts
```

## Winning plan (844 characters)

> Sell missed-call text-back to 4 local plumbers and dentists. Day 1: your agent finds 60 businesses on Google Maps that miss calls, and writes each a 2-line email offering a text-back service: every missed call gets an instant SMS asking what they need. Day 2-3: send the emails, follow up by phone. Price: $250 setup, $49 a month. Close 4 of 60 — a normal 7% reply-to-sale rate. The agent builds each setup in Twilio in under an hour and drafts the reply scripts. Cost to start: $0 — free tiers of Twilio, Gmail and an AI agent. Day 4-5: deliver, send a Stripe payment link, clients pay by card. Day 6-7: money lands: 4 x $250 = $1,000 billed, about $970 in your account after Stripe's ~3% card fees, and the $49-a-month renewals start next month. First action today: pick one trade, find 20 businesses on Google Maps, and send the first email.
