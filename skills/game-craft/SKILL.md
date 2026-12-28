---
name: game-craft
description: Start here for any game design or game polish task. Sets the design brief, diagnoses what is wrong with a game, and routes to the right specialist skill. Use when starting a new game, planning a feature, reviewing a game, or when someone says a game is boring, confusing, flat or needs polish.
license: MIT
---

# Game craft

Goal: work on the thing that most limits the player's experience right now, in the right order.

## Write the brief first

If you were asked only for a review, go to "Review mode" below. Otherwise create or update `docs/game-brief.md` in the game's repo. Keep it to one page. If the project already has a design doc, use that instead and fill in what is missing.

```text
Promise:      You are ___, you ___, and it feels ___.
Player:       who, where, how long, alone or with whom
Feelings:     two or three, in order of importance
Core skill:   the player gets better at ___ and can tell because ___
Loop:         do ___ -> see ___ -> decide ___ -> again, about every ___ seconds
Signature:    the ten seconds you would show in a trailer
Ends when:    ___, and they want another go because ___
Quality tier: stylised (default), or high-end in ___. See `aaa-production`
Engine:       ___, or none. See `custom-engine`
Not doing:    ___
```

Choosing feelings: the [MDA paper](https://users.cs.northwestern.edu/~hunicke/MDA.pdf) suggests replacing "fun" with something specific, such as sensation, fantasy, story, challenge, fellowship, discovery, self-expression or comfortable pastime. It also gives the working order. Designers can only change rules, rules produce behaviour, and behaviour produces feeling. So start from the feeling and work back to the rule.

## Fix in this order

Later layers cannot rescue earlier ones.

1. Is the bare toy pleasant? `finding-the-fun`
2. Do the controls do what the player meant? `game-input`
3. Can the player see what matters? `game-visuals`, `game-hud`, then `game-menus` in the same style
4. Does every action answer back? `game-feel`, `game-animation`, `game-effects`, `game-audio`
5. Is there a reason to go again? `core-loops`
6. Does a stranger get it in a minute? `first-session`
7. Does it keep growing, and is the place worth being in? `skill-progression`, `level-design`, then `world-building`
8. Are the choices fair and varied? `game-balance`
9. Can everyone read it and play it? `game-ui-accessibility`
10. Does it work with other people? `multiplayer-and-social`, then `game-networking` if it is real time

AAA quality is an option, not a goal by itself. If the owner wants it, read the engine section of `aaa-production` before you start, and the rest after step 1 and before making art. `game-modeling` covers 3D assets for any style.

No engine is an option too. If the owner wants to build raw, or the core idea is something engines do badly, read `custom-engine` before you write any code.

When strangers ask for another go, take it to players with `game-publishing`. Read its first two sections earlier, before you choose an engine or a way to earn, because some stores rule out some builds.

`playtesting` applies at every step. For a multiplayer game, move step 10 up to step 2 and choose the network model there, because it changes the architecture.

## Review mode

Use this when the request is to review, critique or diagnose, not to change anything.

1. **Change nothing in the project.** Put the brief in your answer, or skip it if a design doc exists. Keep logs and test output outside the repo.
2. **Play as a new player.** Start with no saved data and read only what the game shows you. Log the time of each first: input, success, reward, confusion, signature moment, end of a round. Capture the busiest moment on the smallest and largest screens, and count what is on it (`game-hud`).
3. **Compare the promise with the first minute.** List what the title screen, store text and design doc promise. Mark each one as delivered, late or missing.
4. **Run whatever simulation exists.** `game-balance` covers how to read the results.
5. **Report**, in this order:
   - The few fixes that matter most, three to five by default. Give the evidence for each: a time, a screenshot, a count.
   - What already works and should be left alone.
   - What you did not test.

If a finding goes against a deliberate choice in the design doc, say so. Name the choice, show the evidence, and leave the decision to the owner.

## Diagnose a complaint

| They say | Look first at |
|---|---|
| "It's boring" | `core-loops`: is there a real decision? Then `finding-the-fun` |
| "I don't get it" | `first-session`, then `game-visuals` |
| "It feels cheap" or "floaty" | `game-feel`, `game-input`, `game-audio` |
| "It's unfair" | `game-input` forgiveness, telegraphs in `game-effects`, then `game-balance` |
| "It's chaos" | `game-visuals`: too much shouting at once |
| "There's too much on screen" | `game-hud`: audit and cut |
| "It looks generic" or "like a web app" | `game-hud`: take the look from the world. Then `game-visuals` |
| "The menus feel webby" or "like another game" | `game-menus`: rebuild them from the HUD's parts |
| "It should look AAA" or "realistic" | `aaa-production` first, then the craft it points to |
| "No engine", "from scratch", "my own engine" | `custom-engine`, then the rest as usual |
| "The characters look stiff" or "slide around" | `game-animation` |
| "The world feels empty" | `world-building` |
| "It lags", "I died behind a wall", "it desyncs" | `game-networking` |
| "It gets samey" | `skill-progression`, `level-design` |
| "It's a grind" | `core-loops` economy section |
| "I had no idea I was winning" | `core-loops`: value that pays out later |
| "Fun with friends, dead alone" | `multiplayer-and-social` |
| "Where do I sell it?" or "Nobody is finding it" | `game-publishing`. If people find it and leave, `first-session` |

## How to work

- Change one layer at a time, and play the result between changes.
- Put tunable numbers in one place, named with units. Someone will want to turn them.
- Numbers marked as defaults in these skills are starting points. Numbers with a link come from that source. Neither overrides what you see players do.
- Before calling anything polished, run the game and look at it, with sound on, on the real target device if you can. Say plainly which of these you could not do.
- You can verify that something works. Only players can tell you it is fun.
