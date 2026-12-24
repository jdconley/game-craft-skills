---
name: game-craft
description: Start here for any game design or game polish task. Sets the design brief, diagnoses what is wrong with a game, and routes to the right specialist skill. Use when starting a new game, planning a feature, reviewing a game, or when someone says a game is boring, confusing, flat or needs polish.
license: MIT
---

# Game craft

Goal: work on the thing that most limits the player's experience right now, in the right order.

## Write the brief first

Create or update `docs/game-brief.md` in the game's repo. Keep it to one page. If the project already has a design doc, use that instead and fill in what is missing.

```text
Promise:      You are ___, you ___, and it feels ___.
Player:       who, where, how long, alone or with whom
Feelings:     two or three, in order of importance
Core skill:   the player gets better at ___ and can tell because ___
Loop:         do ___ -> see ___ -> decide ___ -> again, about every ___ seconds
Signature:    the ten seconds you would show in a trailer
Ends when:    ___, and they want another go because ___
Not doing:    ___
```

Choosing feelings: the [MDA paper](https://users.cs.northwestern.edu/~hunicke/MDA.pdf) suggests replacing "fun" with something specific, such as sensation, fantasy, story, challenge, fellowship, discovery, self-expression or comfortable pastime. It also gives the working order. Designers can only change rules, rules produce behaviour, and behaviour produces feeling. So start from the feeling and work back to the rule.

## Fix in this order

Later layers cannot rescue earlier ones.

1. Is the bare toy pleasant? `finding-the-fun`
2. Do the controls do what the player meant? `game-input`
3. Can the player see what matters? `game-visuals`
4. Does every action answer back? `game-feel`, `game-effects`, `game-audio`
5. Is there a reason to go again? `core-loops`
6. Does a stranger get it in a minute? `first-session`
7. Does it keep growing? `skill-progression`, `level-design`
8. Are the choices fair and varied? `game-balance`
9. Can everyone read it and play it? `game-ui-accessibility`
10. Does it work with other people? `multiplayer-and-social`

`playtesting` applies at every step. For a multiplayer game, move step 10 up to step 2, because it changes the architecture.

## Diagnose a complaint

| They say | Look first at |
|---|---|
| "It's boring" | `core-loops`: is there a real decision? Then `finding-the-fun` |
| "I don't get it" | `first-session`, then `game-visuals` |
| "It feels cheap" or "floaty" | `game-feel`, `game-input`, `game-audio` |
| "It's unfair" | `game-input` forgiveness, telegraphs in `game-effects`, then `game-balance` |
| "It's chaos" | `game-visuals`: too much shouting at once |
| "It gets samey" | `skill-progression`, `level-design` |
| "It's a grind" | `core-loops` economy section |
| "Fun with friends, dead alone" | `multiplayer-and-social` |

## How to work

- Change one layer at a time, and play the result between changes.
- Put tunable numbers in one place, named with units. Someone will want to turn them.
- Numbers marked as defaults in these skills are starting points. Numbers with a link come from that source. Neither overrides what you see players do.
- Before calling anything polished, run the game and look at it, with sound on, on the real target device if you can. Say plainly which of these you could not do.
- You can verify that something works. Only players can tell you it is fun.
