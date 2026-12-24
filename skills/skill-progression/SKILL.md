---
name: skill-progression
description: Plan how players get better over time, including difficulty curves, mastery, unlock pacing, retries and assists. Use when designing levels in sequence, difficulty settings, unlock order, enemy ramps, or when a game is too hard, too easy, grindy or flat in the middle.
license: MIT
---

# Skill progression

Goal: the player keeps getting better, can tell they are, and always has a next thing just out of reach.

## Build a skill ladder first

1. List the verbs the player performs: jump, aim, bluff, plan a route.
2. For each verb, write four rungs: do it at all, do it reliably, do it under pressure, combine it with another verb.
3. Mark which rungs depend on others. That is your teaching order.
4. Assign each level or session at most one new rung.
5. Name what an expert does that a beginner cannot even see. If you have no answer, the game has a low ceiling. Fix the core before adding levels.

## Shape one level around one idea

Nintendo's Koichi Hayashida describes building a stage on [one concept, moving from learning it to a harder use, then a twist, then a show of mastery](https://www.gamedeveloper.com/design/the-structure-of-fun-learning-from-i-super-mario-3d-land-i-s-director). As a spec:

| Beat | What the player meets | Cost of failure |
|---|---|---|
| Meet | The idea alone, in a safe place | None |
| Use | The same idea, with a real stake | Small |
| Twist | The idea reversed, or mixed with one known idea | Normal |
| Prove | A short test with no hints | Normal |

If you cannot name the level's idea in a short phrase, it has two ideas. Split it.

## Shape the whole curve

- **Use a saw-tooth, not a ramp.** Raise pressure, spike, then drop so the player feels their new strength. ([Hodent](https://celiahodent.com/gamers-brain-part-3-ux-engagement-immersion-retention-gdc17-talk/), [Schreiber](https://gamebalanceconcepts.wordpress.com/2010/08/18/level-7-advancement-progression-and-pacing/))
- **Flat difficulty feels easier every hour,** because the player is improving.
- **Track skill and power separately.** Skill is in the player. Power is in the save file. Upgrades can hide the fact that nobody is learning. Test late levels with early gear.
- **Space the new toys.** Many small arrivals beat one big one. If the middle drags, move a late toy earlier.
- **Show growth.** Bring back an early enemy that once hurt. Show a personal best after a loss, not only the loss.

## Failure

- Price failure in seconds lost, not in deaths. Constant failure is fine when the retry is instant. ([Juul](https://jesperjuul.net/text/losttime/))
- Some failure helps. In one small study by Jesper Juul, players who lost lives and then finished [rated the game higher than those who never failed](https://jesperjuul.net/text/fearoffailing/). The result was only near-significant, so treat it as a hint.
- The player should know why they lost before the retry starts. If they blame the game, fix the telegraph before the number.
- Word failure as fixable. Never judge the player.

## Difficulty settings and help

- Prefer visible, optional help offered at the point of struggle over a menu chosen before play.
- Hidden adjustment is a last resort. If you use it, change what is coming, never what is already on screen, and keep it rare. The [Hamlet research system](https://users.cs.northwestern.edu/~hunicke/pubs/Hamlet.pdf) worked this way, though the paper does not show that players liked it more.
- Never use hidden help in competitive play.
- Expose separate dials where you can: speed, damage, timing window, aim help. People struggle with different things.
- You are the worst judge of your own easy mode. Test it with new people, and err toward easier.

## If this happens, suspect this

| Players | Suspect | Try |
|---|---|---|
| Say "too hard" | They cannot see the cause of failure | Clearer telegraph, death cause, slower first case |
| Say "unfair" | Input or hitbox mismatch | See `game-input`, then forgiveness windows |
| Quit after one death | Long or identical replay | Closer checkpoint, faster restart |
| Win without failing, shrug | Too little challenge | Raise pressure, keep retries cheap |
| Say "grindy" | Missing decisions, bad tuning or weak feedback | Work out which one before changing numbers |
| Stall at one spot | Two new things at once | Split them |
| Experts leave | Low ceiling | Add depth to old verbs before adding new ones |

## Done when

- [ ] Every level names one idea and its rung on the ladder.
- [ ] Retry takes a couple of seconds in action games.
- [ ] A new player and an expert both have something to work on.
- [ ] You have logged time, attempts and cause of death for each level.

Related: `first-session`, `level-design`, `game-balance`, `playtesting`.
