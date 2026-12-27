---
name: game-animation
description: Make characters, creatures and objects move well in games, from simple sprite and tween animation to AAA motion matching, IK, facial animation and physics. Covers responsiveness against realism, blending, foot sliding, animation events, motion capture, rigs, crowds, networking and performance. Use when adding or fixing character movement, combat animation, transitions, cutscenes or faces, or when motion looks stiff, floaty, sliding, robotic or feels slow to respond.
license: MIT
---

# Game animation

Goal: the character does what the player asked, at once, and still looks alive.

`game-feel` covers hitstop, shake and camera. This skill covers bodies.

## The main conflict

Realistic bodies need time to start, stop and turn. Players want an answer now. Decide who wins for each action, and write it down:

| Action | Default winner |
|---|---|
| Aim, jump, dodge, block, shoot | Control. Change state at once, let the body catch up |
| Walk, run, turn | Control, with short starts and stops |
| Heavy attack, reload, climb | Animation, with a clear point where it can be cancelled |
| Story scene, finishing move | Animation |

Daniel Holden describes two objects: a simple [simulated capsule, and the visible character](https://theorangeduck.com/page/code-vs-data-driven-displacement). Code moves the first. Animation moves the second. The craft is in how far apart you let them drift. Close together feels exact and slides. Far apart looks natural and feels loose. Allow a small gap, and close it smoothly.

## Choose the level

| Level | Method | For |
|---|---|---|
| 1 | Tweens, squash and stretch, frame-by-frame | 2D, small games, objects |
| 2 | Clips with a state machine and blend spaces | Most 3D games. Clear and cheap |
| 3 | Level 2 with IK, leaning, layered upper body, physical extras | High-end look on a small budget |
| 4 | Motion matching | Realistic movement in third person |

Do not start at 4. Good timing at level 2 beats a badly tuned level 4.

**Motion matching** drops most of the state machine. Many times a second the system picks the recorded frame that best fits the current pose and the path the player wants. It needs plenty of clean motion data and careful tuning.

In [Unreal](https://dev.epicgames.com/documentation/en-us/unreal-engine/motion-matching-in-unreal-engine), begin with the free [Game Animation Sample](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-animation-sample-project-in-unreal-engine) and put your own character into it. Use it to learn. It relies on Choosers, which the [5.9 docs](https://dev.epicgames.com/documentation/en-us/unreal-engine/experimental-features) list as Experimental, so check each part before you ship it. Epic advises using as few path samples as possible. Track the feet for walking, and the hands for climbing. Unreal 5.9 also has a new animation framework. It is Experimental, so do not ship on it yet.

## Process

1. **List the moves** the player can do and the order they can happen in.
2. **Grey capsule first.** Tune speed, acceleration, jump and dodge with no animation. `game-input`, `game-feel`.
3. **Key poses only.** Hold start, contact and end. Play it. Is each move clear from the outline alone?
4. **Fit clips to the timing** from step 2. Do not change the timing to fit the clip.
5. **Transitions.** Start, stop, turn, land. These show quality more than the loops do.
6. **Ground it.** Feet on slopes, hands on things, eyes on targets.
7. **Life.** Breathing, weight shift, glances, reaction to damage and weather.
8. **Test at 30 frames a second, on a slope, against a wall, while spamming every button.**

## Attacks

- Three parts: wind-up, contact, recovery. Player attacks have a short wind-up. Enemy attacks have a long one, so they can be read.
- Hold a strong pose just before and just after contact. The middle can be very fast.
- Mark frames for hit window, cancel, footstep, sound and effect. Gameplay reads the **timer**, not the picture. A skipped frame must not skip a hit.
- Let a dodge or block cancel recovery early. Being stuck in an animation is the most common complaint.
- Enemy tells come from the body first. `game-effects` adds to them.

## Blending

- Short: about 0.1 s for actions and 0.2 to 0.3 s for movement (defaults).
- Match the feet. Blend a left step into a left step.
- **Inertialisation** switches to the new clip at once and fades out the leftover difference. It is cheaper than running two clips and feels quicker. [Dead blending](https://theorangeduck.com/page/dead-blending) is a simpler relative.
- Fading by a fixed fraction each frame changes with the frame rate. Use the exact form, from Holden's [spring notes](https://theorangeduck.com/page/spring-roll-call):

```js
// Moves half of the remaining distance every `halfLife` seconds, at any frame rate.
export function damp(value, goal, halfLife, dt) {
  if (halfLife <= 0) return goal;
  return goal + (value - goal) * Math.pow(2, -dt / halfLife);
}
```

It is exact for a goal that stays still. Behind a moving goal, the lag still varies slightly with frame rate. For angles, first take the short way round. `game-feel` writes the same formula with `k`, where `halfLife = 0.693 / k`.

## Grounding

- **Foot sliding:** match play speed to ground speed. Then lock the foot while it is planted.
- **Slopes and steps:** raise the feet with IK and lower the hips so the legs reach. Limit both.
- **Looking:** eyes first, then head, then chest. Limit the angles.
- **Holding:** the second hand follows the weapon by IK.
- **Leaning** into turns and speed is cheap and adds a lot.
- **Warping:** bend a clip slightly so that a jump, vault or strike lands on its target. Unreal calls it motion warping. Keep the change small.
- Turn IK off smoothly during jumps, hits and falls.

## Physics

- Cloth, straps, tails and hair: a few simulated bones are often enough.
- Hits: push the nearest bone and ease back. It keeps control and looks reactive.
- Falling over: blend from animation to physics, and keep some muscle. A limp body looks fake.
- Record which way they fell, so they can get up from there.

## Faces

- Eyes matter most. Small quick movements, blinks when they look away, focus on the right thing.
- Record sound first, then animate to it.
- [MetaHuman](https://dev.epicgames.com/documentation/en-us/metahuman/metahuman-documentation) tools turn phone video or a sound file into facial animation.
- Without the budget for good close-ups, do not make close-ups. Use distance, masks, radio voices or silhouettes.

## Getting motion

| Source | Note |
|---|---|
| By hand | Best for attacks, creatures and style |
| [Mixamo](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html) | Free for commercial games. Humanoids. Widely recognised |
| Bought packs | Buy from one maker, so the motion matches |
| Video to motion | Epic's free plug-in is [Beta](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-9-release-notes): one person, a fixed camera, Windows only. Good for drafts and minor characters |
| Suit or studio | For large amounts of matching motion |
| Generated from text | Unreal's version is Experimental. Drafts only |

All capture needs cleaning: feet, hands, jitter, loops. Then make it stronger. Raw human motion looks weak in a game, so speed up the player's wind-ups and hold key poses.

Different body sizes need [retargeting](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-animation-sample-project-in-unreal-engine). Check hands on hips, two-handed weapons and foot height.

## Many characters

- Update far ones less often. Unreal's [animation budget tool](https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-budget-allocator-in-unreal-engine) keeps the total under a set time by importance.
- Fewer bones, no IK and no cloth at a distance.
- Large crowds: play motion from a texture on instanced meshes (vertex animation textures).
- Offset start times and vary speed, or the crowd moves as one.
- In Unreal, move work off the main thread. See Epic's [optimisation page](https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-optimization-in-unreal-engine).

## Online

- Send state and start time, not bones. Each machine plays its own animation.
- The server decides hits. If shots test against limbs, it must know the pose. Riot [updates poses every fourth frame](https://www.riotgames.com/en/news/valorants-128-tick-servers) and blends between them.
- Start your own action at once. If the server refuses it, blend out. Do not snap.
- Avoid movement driven by animation for players online, unless your network system supports it. See `game-networking`.

## Reduced motion and comfort

Do not tie the camera to head bones in first person. Offer reduced bobbing and shake. See `game-ui-accessibility`.

## If this happens, suspect this

| Symptom | Suspect |
|---|---|
| Feels slow to respond | Wind-up before the state changes, long blends, no cancel |
| Skating | Speed mismatch, no foot lock |
| Floaty | Even timing, no holds, soft landing |
| Robotic | Everything starts and stops together. Offset the parts |
| Pops | Missing transition, or a blend taking the long way round |
| Arms through body | Retargeting, or no layer limits |
| Fine alone, bad in a group | Same start time, or too much full-rate animation |
| Motion matching jitters | Too little data, or it switches too eagerly |

## Done when

- Something visible changes on the first frame after each input, and the new pose is clear within about 0.1 s (default).
- Each attack reads from its outline alone.
- No visible sliding in normal play at the game camera.
- Walls, slopes and button mashing produce nothing broken.
- The busiest scene stays in the animation budget. Default: 2 ms on the main thread.
- Someone who has not seen it can tell the character's mood with the sound off.

Related: `game-feel`, `game-input`, `game-effects`, `game-modeling`, `aaa-production`, `game-networking`.
