---
name: level-design
description: Design levels, courses, arenas, puzzles and encounters with clear goals, good pacing and readable space, in 2D or 3D. Use when laying out or generating levels, planning encounters or waves, fixing pacing, or when players get lost, stall at entrances or find levels samey.
license: MIT
---

# Level design

Goal: a sequence of moments with rhythm, where the player always knows what they want and gets to work out how.

## Process

1. **One idea.** Name what this level is about in a short phrase. See `skill-progression` for the four beats that develop it.
2. **Beat list.** Write 5 to 9 beats. For each: what happens, what the player decides, intensity from 1 to 5.
3. **Plot intensity over time.** Look for a flat stretch, a missing rest or a peak in the wrong place.
4. **Metrics first.** Build a test room with gaps, ledges, corridors and turns of different sizes. Write down what is comfortable, tight and impossible. Use only those numbers.
5. **Block out** in plain shapes. Move through it with the real character, at real speed, with collision on.
6. **Playtest, change, repeat.** Then dress it.

Test isolated beats and keep the good ones before joining them up.

Record metrics in units the player feels:

```yaml
player: { width: 1, jump_height: 2.5, jump_distance: 4 }   # in player widths
gap: { easy: 2.5, normal: 3.2, hard: 3.8 }
time: { spawn_to_first_choice_s: 5, between_events_s: [6, 15] }
```

The values above are examples. Measure yours.

## Pacing

- Intensity is stakes and tension, not just difficulty. A quiet walk toward something huge can be intense.
- Alternate. A peak needs a valley before it to register.
- Trigger events by progress, not by a clock, so that the player sets the pace. Half-Life's team [tied events to distance moved](https://www.gamedeveloper.com/design/the-cabal-valve-s-design-process-for-creating-i-half-life-i-).
- Vary what the player is doing, not only how hard it is: fight, look, solve, move, choose.
- End on something, then get out quickly.

## Clear goal, open method

- Say what to do, not how. Never punish a solution you did not think of. ([Dan Taylor](https://www.gamedeveloper.com/design/ten-principles-of-good-level-design-part-1-))
- Show the goal early, then let the route wind.
- Offer a risky side route with a visible reward. Difficulty chosen in play beats difficulty chosen in a menu.
- Reuse space in both directions, with something changed on the way back.

## Finding the way

Use the quietest cue that works, and go louder only when testing shows you need to:

1. The shape of the space, and a landmark.
2. Light, contrast and motion on the exit.
3. Pickups or characters that lead the way.
4. An event that points at it.
5. A marker on screen.

Players rarely look up unless given a reason. Test each cue with someone who does not know the level.

## Encounters

- Give the player a look at the space before it gets dangerous, when you want planning. Take that away when you want surprise, but do it rarely. An ambush works once.
- **The doorway problem:** players fight from the entrance because it is safest. Put good cover and rewards inside, hide information from the doorway, or make entry one-way. ([Andrew Yoder](https://andrewyoderdesign.blog/2019/08/04/the-door-problem-of-combat-design/))
- Introduce enemies alone, then in pairs that cover each other's weakness. Three kinds at once is already complex.
- Each enemy should force a different response. If two are beaten the same way, cut one.
- Make the end of a fight obvious.

## Arenas and multiplayer maps

- Time travel in seconds from spawn to action. Too long is dull, too short is chaos.
- Give every strong position at least two ways in.
- Avoid dead ends unless they hold something worth the risk.
- Watch heat maps of deaths and time spent. Empty areas are cost without value.

## Generated levels

- Generate from hand-made pieces that are good alone.
- Check every result by machine: reachable, no soft locks, within metrics, start area safe.
- Score results against the intensity plan and throw away the bad ones. Generating is cheap.
- Log the seed so that you can reproduce any level.
- Look at 50 at once. If they blur together, add variety in the ideas, not in the noise.

## Small games

A level can be a wave, a puzzle, a hand of cards or a 30-second round. The method still holds: one idea, beats, contrast, a clear end.

## If this happens, suspect this

| You see | Suspect |
|---|---|
| "What now?" | Goal hidden, or information arrives in the wrong order |
| Fighting from the doorway | Nothing worth entering for |
| Late levels feel flat | No rests, intensity stuck high |
| Feels huge or slow | Built with a flying camera. Check travel seconds |
| New mechanic ignored | No safe place to learn it |
| Nobody finds the secret | Accept it, or raise the cue one step |

## Done when

- [ ] The idea fits in a phrase, and each beat serves it.
- [ ] The intensity plot has peaks and valleys.
- [ ] Every distance comes from the metrics.
- [ ] A new person finished without directions.
- [ ] No way to get stuck, checked by a bot or by deliberate abuse.

[The Level Design Book](https://book.leveldesignbook.com/) is free and goes much deeper, mostly for 3D.

Related: `skill-progression`, `game-visuals`, `world-building`, `playtesting`.
