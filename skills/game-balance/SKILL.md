---
name: game-balance
description: Tune numbers, costs, items, characters, matchups and comeback mechanics so many choices stay worth making. Use when setting stats, prices, damage, drop rates or scoring, when one strategy dominates, when matches snowball, or when writing a balance simulator.
license: MIT
---

# Game balance

Goal: many choices are worth making, and the winner is usually the player who chose better.

## Before touching numbers

1. Say what the balance is for. Competitive fairness, a smooth solo curve and lively family games need different answers.
2. Put every tunable number in one data file, with units in the names (`dash_cooldown_ms`).
3. Keep the simulation separate from rendering so it can run headless. Then bots can play thousands of rounds while you sleep.
4. Fix the random seed for comparisons.

## Costed items

- Pick one currency to measure everything in. Price the simplest single-effect items first, then solve for one unknown at a time. ([Schreiber, cost curves](https://gamebalanceconcepts.wordpress.com/2010/07/21/level-3-transitive-mechanics-and-cost-curves/))
- Check the curve against items you already know feel too strong or weak. If the model disagrees with play, fix the model.
- Turn strict upgrades into sidegrades: equal overall, better in different situations.
- Averages lie about spikes. Two weapons with equal damage per second are not equal if one kills in a single hit.

## Counters

- Every strong move needs an answer, and the answer needs an answer. ([Sirlin](https://www.sirlin.net/articles/balancing-multiplayer-games-part-2-viable-options))
- Rock-paper-scissors loops stop one strategy from taking over, but small payoff changes shift them in odd ways. Making one option pay more can mostly raise use of its counter. ([Schreiber](https://gamebalanceconcepts.wordpress.com/2010/09/01/level-9-intransitive-mechanics/))
- Counters should be playable, not decided at the select screen.
- Matchups grow fast. Twenty characters make 190 pairs, so keep rosters small.

## Tuning

- If a number is wrong, [double it or halve it](https://gamedesignconcepts.wordpress.com/2009/08/20/level-16-game-balance/). Small nudges hide the answer. Refine once you have overshot.
- Change one thing per test.
- Fix order: remove what is unbeatable, then what is useless, then narrow the gap in between. ([Sirlin](https://www.sirlin.net/articles/balancing-multiplayer-games-part-3-fairness))
- Players overreact to nerfs. Wait before reverting.
- Sources disagree on whether new things should launch strong or weak. A workable split: strong in testing so people use them, tuned down before release.

## Snowballs and comebacks

- Draw the feedback loop. If winning makes winning easier, the match is decided before it ends. The [MDA paper](https://users.cs.northwestern.edu/~hunicke/MDA.pdf) uses Monopoly as its example: the gap widens and the losers stop caring.
- Three fixes: help those behind, tax those ahead, or end the match sooner.
- Prefer comebacks that hand over an opportunity, not a result. A trailing player should still have to play well.
- Never leave someone beaten but stuck playing. End it, or give them something to do.
- Too much catch-up makes the early game pointless. If the lead at halftime says nothing about the winner, turn it down.

## Randomness

- Luck before a decision (a dealt hand) creates problems to solve. Luck after a decision (a missed shot) can feel like theft. Use more of the first.
- Players misread odds. If you display 90%, consider guarding against ugly streaks, and be honest about it when money or competition is involved.
- More luck suits mixed-skill groups and short rounds. Less luck suits ranked play.

## Bot simulation recipe

1. Write three bots: random, greedy, and one per strategy you care about.
2. One-on-one: play each pairing at least 1,000 times, swapping seats. Three or more players: see below.
3. Report win rate, match length, lead changes, first-player advantage, and use of each option.
   Also report when each signature event first happens and how often per round. A fair game can still hide its best moment.
4. Flag any option used far more or less than its peers, any seat that wins too often, and rounds decided early.
5. Treat results as leads to investigate. Bots do not know what is fun, and weak bots hide strong strategies.

### Free-for-all

- A fair win rate is 1/N, not 50%. With five players it is 20%.
- Swap one player's strategy and keep the seeds and opponents the same. Then the swap is the only cause. Rotate that player through every seat in both runs.
- Report average place as well as win rate. A strategy that always comes second never wins, but it is not weak. A fair average place is (N + 1) / 2, so 3 with five players.
- State the margin of error. The standard error of a win rate is `sqrt(p * (1 - p) / n)`, so 320 rounds at 20% gives about plus or minus 2.2 points. Never call a winner inside that. Up to about twice that is still weak evidence, so run more rounds.

### Weaker players

Bots of equal skill hide how a newcomer fares.

1. Take a competent bot and weaken it in steps: let it re-decide less often, and add error to its aim or steering.
2. Play each step against full-strength bots, on the same seeds.
3. Chart average place at each step. A gentle slope leaves room to learn. A sudden drop to last means small mistakes cost too much.
4. Call these simulated players in the report. They are not real people, so confirm with `playtesting`.

## If this happens, suspect this

| You see | Suspect | Try |
|---|---|---|
| Everyone picks one option | Dominant, or just easiest to use | Compare pick rate with win rate |
| High win rate, low pick rate | Strong but hard or hidden | Teach it before nerfing it |
| Leads never change | Runaway feedback loop | See snowballs above |
| First player wins too often | Seat advantage | Compensate the second seat, or shorten turn one |
| Matches drag | Defence beats offence | Shrinking space, rising stakes, sudden death |
| Bots finish level, newcomers finish last | Only equal skill was tested | Weaken one bot in steps |

## Done when

- [ ] No option is always right, and none is never right.
- [ ] A losing player still has a real chance, or the match is nearly over.
- [ ] You can explain each number, or have marked it as a guess.
- [ ] Simulated win rates come with the number of rounds and the margin of error.

Related: `core-loops` for economies, `multiplayer-and-social`, `playtesting`.
