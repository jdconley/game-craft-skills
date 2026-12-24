---
name: core-loops
description: Design the core loop, meta loop, rewards, economy and healthy reasons to return. Use when designing what players repeat, rounds, progression, currencies, shops, unlocks, daily features or streaks, or when a game feels repetitive, grindy or gives no reason to play again.
license: MIT
---

# Core loops

Goal: the thing players repeat most is the best thing in the game, and each pass leaves them with a reason for the next.

## Draw the loop

```text
decide -> act -> the world changes -> the player sees it -> the player understands more -> decide
```

Fill in each step with something concrete from the game, then answer:

1. How many seconds is one pass? Draw a separate loop for each scale: moment, round, session, week.
2. What does the player know at the end that they did not know at the start?
3. What makes the next pass different from this one?
4. Can the player see what they could do, that it registered, what changed, and whether it helped? Koster treats [missing any of these](https://www.raphkoster.com/?p=48717) as a broken interaction.

A game has a loop problem if the moment-scale loop is only a way to earn things in the longer ones.

## Put a real decision in it

Weak decisions have no effect, one obvious answer, or nothing to judge by. ([Schreiber](https://gamedesignconcepts.wordpress.com/2009/07/20/level-7-decision-making-and-flow-theory/)) Strong ones trade one good thing for another without full information. Ways to get there:

- Safe and small, or risky and big.
- Now or later.
- Help yourself or hurt them.
- Spend it here or save it.
- Commit early for more, or wait and see.

Time pressure makes simple choices exciting. It also makes complex ones annoying.

## Loops and one-offs

Some content gives its value once: a cutscene, a puzzle solution, a story beat. Some gets better with repetition. Cook calls these [arcs and loops](https://lostgarden.com/2012/04/30/loops-and-arcs/).

- Take out everything that can only be enjoyed once. What is left is the game people will still play next month.
- A small team cannot win by making one-offs faster than players eat them.
- Prefer parts that combine. Six shapes, four seasons and five rarities make 120 items. ([Cook, on Cozy Grove](https://lostgarden.com/2021/01/04/designing-game-content-architectures/))

## Rewards

- The best reward is a new thing to do. Next is proof of getting better. Last is a bigger number.
- Tell players what they did well, specifically: "cleared without a hit".
- A meta-analysis of 128 experiments found that [expected, tangible rewards reduced interest](https://www.selfdeterminationtheory.org/SDT/documents/2001_DeciKoestnerRyan.pdf) in things people already enjoyed, surprise rewards did not, and informative praise helped. Those were mostly lab and school tasks, not games, so treat it as a warning, not a law.
- Never pay for something players were already doing happily.
- Several small gains usually beat one large one. Do not stack your best moments together.
- If drops are random, guarantee one after a dry spell.

## Value that pays out later

Some games earn points all the time but pay them in one lump much later. Until then the score says "you're losing" to a player who is doing well.

- **Show value as it is earned**, close to what earns it. Prefer something that grows, such as a pile or a gauge, to a line of text. On the thing itself is better than one more HUD element (`game-hud`).
- **Keep it apart from what is banked.** Two amounts, two looks, never one blended total.
- **Show what is still at risk**, and what could take it away.
- **Make the payout a transfer.** What built up visibly moves into the total. A number that just appears explains nothing.
- **Keep it honest.** The amount shown is what would be paid right now, with caps, splits and multipliers applied. Use the same function for the display and the payout.

## Economy

1. **Trace every resource forward** until it reaches something players care about. A resource that leads nowhere is a chore. ([Cook, value chains](https://lostgarden.com/2021/12/12/value-chains/))
2. **List sources and sinks by how they grow:** one-time, steady, by effort, compounding.
3. **Match growth.** A sink must grow at least as fast as its source. One huge price does not fix steady income.
4. **Keep sinks slightly above sources.** Far above feels like a wall. Below, currency piles up and stops mattering.
5. **Simulate it.** Print a table of balance by day for a light, normal and heavy player before writing any UI. Ten a day is 7,300 after two years.
6. **Add a currency only when it protects a second activity.** If two activities pay the same coin, players pick the faster one and drop the other.

## Coming back, without tricks

Give people a reason to return, not a punishment for leaving.

| Prefer | Avoid |
|---|---|
| Something new or a friend's move waiting | Things that rot while they are away |
| A streak that pauses or forgives | A streak that resets to zero |
| A natural end to each session | Removing every stopping point |
| Clear prices and odds | Buying a way past a wall you built |
| One useful notification | Guilt from a sad mascot |

Ask of each feature: could the player predict the time and money it takes? Would they regret it later? Could they spend by accident? Do they play it from obligation? These questions are adapted from [Zagal, Björk and Lewis](https://gup.ub.gu.se/file/101018). [Others argue](https://eprints.whiterose.ac.uk/156460/1/DiGRA_2020_paper_189.pdf) that "dark pattern" is a poor label, but keep the questions about openness and regret. Be stricter for children.

On iOS, [odds must be shown before buying random items, and bought currency may not expire](https://developer.apple.com/app-store/review/guidelines/).

## If this happens, suspect this

| Players | Suspect | Try |
|---|---|---|
| "Why am I doing this?" | Resource with no visible purpose | Show the payoff first |
| Hoard currency | Sinks too small | Add a sink that grows |
| Quit at one price | Dead spot in the curve | Smooth it |
| Stop using a verb | Nothing needs it any more | New use, or cut it |
| Always choose the same thing | Obvious answer | Add a trade-off |
| Choose at random | No information | Show consequences |
| Think they are losing while doing well | Earnings build up unseen | Show the unbanked amount growing |
| Play only for the daily bonus | The loop is weak | Hide the bonus in a test, fix the loop |

## Done when

- [ ] The loop is drawn at each time scale, with seconds.
- [ ] The moment loop is fun with all rewards turned off.
- [ ] Each pass contains a choice two good players could disagree about.
- [ ] The economy table has been run for three player types.
- [ ] Anything earned but not yet paid is on screen, and matches what would be paid.
- [ ] Nothing punishes a week away.

Related: `finding-the-fun`, `game-balance`, `skill-progression`.
