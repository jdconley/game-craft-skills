---
name: game-effects
description: Design and implement visual effects such as hits, explosions, trails, telegraphs, particles and shaders that communicate and feel good without hiding play. Use when adding particles, impact effects, shader effects, transitions or celebrations, or when effects are cluttered, weak, slow or unsafe.
license: MIT
---

# Game effects

Goal: every effect tells the player something true, at the right volume, then gets out of the way.

## Specify before building

```text
Event:      what happened
Tells:      what the player should know or do
Importance: 1-10
Seen by:    everyone, or only the player involved
Shape:      matches the hitbox? which direction?
Life:       anticipation / impact / fade, in ms
Pairs with: sound, shake, haptic, animation
```

If "Tells" is empty, it is decoration. Decoration gets low contrast and a small budget.

## Three stages

| Stage | Job | Starting point |
|---|---|---|
| Anticipation | Warn, build | Long if it must be dodged, almost none if the player caused it |
| Impact | The peak, brightest and biggest | 1-3 frames of flash, full size fast |
| Fade | Settle, leave space | Longest, easing out, losing contrast |

Never animate an effect at constant speed. Fast out, slow away.

## Rules

- **Shape equals hitbox.** If it looks like it hit, it hit. A mismatch [frustrates players](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/).
- **Direction reads in a still frame.** Bright leading edge, soft tail.
- **One look per meaning.** All healing shares a look, all danger shares another. Players learn it once.
- **Danger is reserved.** Do not use the danger colour for treats.
- **Scale to the event.** If a footstep and a final blow use the same effort, neither means anything. Keep three tiers: small, medium, once-a-round.
- **Layer it.** A good hit is a flash, a shape, a few directional bits and something left behind. Four simple layers beat one complex one.
- **Clean up.** Leftover smoke hides the next threat.
- **Test the pile-up.** Look at the worst moment with everyone firing.

## Particles

- Fixed-size pool, allocated once. When full, reuse the oldest or skip the least important.
- Vary start speed, size, spin and lifetime. Bell-curve randomness [looks more natural](https://natureofcode.com/particles/) than even randomness for smoke and dust.
- Drive size and alpha from life with a curve.
- Additive blending glows on dark scenes and vanishes on bright ones.
- Fewer, larger, better-shaped particles beat many dots, and cost less overdraw.
- Update with real delta time, and clamp it after a pause.

```ts
// gaussian() returns a bell-curve random number, mean 0, deviation 1
function burst(pool: Pool, x: number, y: number, dir: number, n: number) {
  for (let i = 0; i < n; i++) {
    const p = pool.take();              // null when the budget is spent
    if (!p) return;
    const a = dir + gaussian() * 0.35;  // spread around the hit direction, in radians
    const s = 220 + gaussian() * 60;    // px/s
    p.set(x, y, Math.cos(a) * s, Math.sin(a) * s, 0.25 + Math.random() * 0.2);
  }
}
```

In Godot, use `one_shot` with high `explosiveness` for bursts, `preprocess` for ambient effects that should already be running, and set the visibility rect so culling is right. ([docs](https://docs.godotengine.org/en/stable/tutorials/2d/particle_systems_2d.html))

## Shader recipes

- **Hit flash:** mix toward white by a uniform that drops from 1 to 0. Flash the object, not the screen.
- **Dissolve:** compare noise with a threshold, and add a bright band just above it.
- **Shockwave:** a ring at `distance - time`, masked with two `smoothstep`s.
- **Outline or highlight:** use it for "you can use this", nowhere else.
- **Pulse:** `sin(time)` remapped to a narrow range. Slow means available, fast means urgent.

```glsl
float n = texture(noiseTex, uv * 2.0).r;
if (n < cut) discard;
float edge = 1.0 - smoothstep(cut, cut + 0.08, n);
color.rgb += edge * edgeColor * step(0.001, cut);
```

On phones, sample a baked noise texture instead of summing octaves per pixel.

## Safety and comfort

- No more than three flashes a second, and keep saturated red flashes out altogether. The [Xbox guideline on photosensitivity](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-118-photosensitivity) and [WCAG](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) have the thresholds. Enforce it in code with a limiter, since effects stack in ways no one planned.
- Following a guideline does not prove an effect is safe for everyone. Say so.
- Offer reduced flashing and reduced motion, and respect the system setting.
- A warning screen does not replace removing the trigger.

## Celebrations

Save the biggest effect for the rarest moment. Let the player skip it after the first time, and get them back to playing quickly.

## Done when

- [ ] Each effect's spec has a "Tells" line, or it is marked as decoration.
- [ ] Hitboxes match, checked with an overlay.
- [ ] The busiest moment is still readable.
- [ ] No allocation during play, and the frame budget holds.
- [ ] The flash limiter works, and reduced motion still leaves clear feedback.

Realistic or cinematic effects, destruction, weather and wind: [high-end effects](references/high-end-effects.md). Use it only if the project chose that tier in `aaa-production`.

Related: `game-feel`, `game-visuals`, `game-audio`, `game-animation`, `aaa-production`.
