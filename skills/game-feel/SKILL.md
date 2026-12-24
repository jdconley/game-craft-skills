---
name: game-feel
description: Make actions feel responsive, weighty and satisfying through motion tuning, hitstop, screen shake, camera, squash and stretch, and layered feedback. Use when movement, jumps, hits or UI feel floaty, stiff, weak or lifeless, or when adding juice and polish to interactions.
license: MIT
---

# Game feel

Goal: the player's intention and the screen's response feel like one thing.

## Work in this order

1. **Response.** Fix input delay and motion curves first. See `game-input`.
2. **Context.** Give movement something to push against: spacing, surfaces, obstacles. Build a test room with varied gaps and objects, and tune there.
3. **Feedback.** Add the layers below, one at a time.
4. **Restraint.** Rank events, then turn most of it down.

Effects on top of bad motion make expensive bad motion.

## Layers of a good hit

Everything starts on the same frame.

| Layer | Example | Starting point |
|---|---|---|
| Target reacts | Flash, squash, knockback, stagger | Always |
| Sound | Click plus body | Always. Often the biggest win |
| Freeze | Both parties stop | 20-50 ms light, 80-120 ms heavy |
| Particles | Sent along the hit direction | A handful |
| Camera | Kick or shake | Medium hits and up |
| Haptic | Matched to weight | Medium hits and up |
| Aftermath | Debris, mark, number | If it helps |

Reference points: Celeste freezes for [0.05 s at the start of a dash and 0.1 s on an explosive launch](https://github.com/NoelFB/Celeste/blob/master/Source/Player/Player.cs). Smash Bros. [scales the freeze with damage and caps it](https://www.ssbwiki.com/Hitlag). Rapid fire needs very short freezes or none.

During a freeze, keep reading input and keep UI and audio running. In multiplayer, freeze the visuals of the people involved, never the shared simulation.

## Motion

- Fast start, soft finish. Constant speed looks mechanical.
- Small anticipation for enemies and heavy moves. None for the player's own quick actions: respond first, animate after.
- Overshoot and settle for things that arrive. A spring does this without key frames.
- Squash and stretch keep volume: if x grows, y shrinks. Around 10 to 25%.
- Offset related parts by a frame or two so they do not move as a block.
- UI feedback around 100 ms, larger transitions 200 to 300 ms. [Half a second already drags](https://www.nngroup.com/articles/animation-duration/).

```ts
// Damped spring. Stable at any frame rate because it steps in fixed slices.
function spring(s: { x: number; v: number }, target: number, dt: number, freq = 4, damping = 0.5) {
  const w = freq * 2 * Math.PI;
  for (let left = Math.min(dt, 0.1); left > 0; left -= 1 / 240) {
    const h = Math.min(left, 1 / 240);
    s.v += (w * w * (target - s.x) - 2 * damping * w * s.v) * h;
    s.x += s.v * h;
  }
}
```

## Jump shape

Crisp launch, soft top, firm fall. Choose height and time, then compute the physics. The formulas are in `game-input`. Reasonable starts: 0.35 to 0.45 s to the top, fall gravity 1.5 to 2 times rise gravity, and about half gravity near the top while jump is held.

## Screen shake

Add "trauma" on each event, square it, and drive smooth noise with it. The approach is usually credited to Squirrel Eiserloh.

```ts
trauma = Math.min(1, trauma + hit);            // 0.2 small, 0.5 big, 0.8 rare
trauma = Math.max(0, trauma - 1.2 * dt);       // about a second at most
const s = trauma * trauma * settings.shake;    // settings.shake is 0..1
cam.offsetX = 0.02 * viewH * s * noise(1, t * 25);
cam.offsetY = 0.02 * viewH * s * noise(2, t * 25);
cam.roll    = 0.03 * s * noise(3, t * 25);     // radians
```

- Use smooth noise, not a new random number each frame.
- Direction tells the player something. Kick along the hit, then settle.
- Apply it to a render-only offset. Never shake the HUD, the aim point or touch targets.
- Constant shake means nothing. Save it for impacts.

## Camera

1. Show what the player needs next, then respond to control, then stay comfortable. ([Itay Keren's survey of 2D cameras](https://www.gamedeveloper.com/design/scroll-back-the-theory-and-practice-of-cameras-in-side-scrollers) is the best single read.)
2. Give the player a dead zone they can move in without moving the camera.
3. Do not follow jumps vertically. Catch up on landing.
4. Look ahead in the facing direction, and change sides slowly.
5. Never let the player leave the frame.
6. For groups, frame everyone, with a limit on zoom.

Smoothing that behaves the same at any frame rate: `cam += (target - cam) * (1 - Math.exp(-k * dt))`, with `k` around 5 to 12.

## Restraint

One study found [medium and high juice both beat none and extreme](https://ar5iv.labs.arxiv.org/html/2011.09201). So:

- Three tiers. Small for common actions, medium for successes, large for once or twice a round.
- Ask what each effect tells the player. No answer, no effect.
- Turn everything on at the busiest moment and check that the game is still readable.
- Sometimes the fix is a rule change: a bigger bullet, a weaker enemy, more knockback.

## Comfort

Route shake, freeze, flash and vibration through one module with a 0 to 1 multiplier for each. Expose them in settings. Default from the system's reduced-motion preference. With all of them at zero, hits must still read clearly.

## If it feels like this, suspect this

| Feels | Suspect first |
|---|---|
| Floaty | Low gravity, equal rise and fall, too much air control, silent landing |
| Stiff | No easing at the top of the arc, no turn boost, instant stops |
| Laggy | Wind-up animation before the effect, smoothing on input |
| Weak | Target does not react, no sound, no freeze. Check these before shake |
| Slippery | Low friction, no extra push when reversing |
| Jittery | No interpolation, or camera and target updated on different clocks |
| Hollow payout | The total jumps with no visible source. Move the earnings into it, and tick the total as they land |
| Messy | Everything is at maximum |
| Nauseating | Vertical follow, constant shake, sudden camera starts |

## Done when

- [ ] Something visible and audible happens on the first frame after input.
- [ ] A person can tell a light hit from a heavy one with the sound off, and again with the screen covered.
- [ ] It feels the same at 60 and 120 Hz.
- [ ] Every value sits in one tuning file.
- [ ] Someone has played it by hand. Screenshots cannot show feel, so say so if no one has.

Related: `game-input`, `game-effects`, `game-audio`.
