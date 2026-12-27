---
name: game-visuals
description: Make game graphics readable, coherent and good-looking, covering visual hierarchy, silhouette, value, color, lighting, art direction on a small budget and rendering performance. Use when choosing an art style, building scenes, sprites, materials or lighting, when the screen is hard to read, or when frame rate is poor.
license: MIT
---

# Game visuals

Goal: at a glance the player knows where they are, what threatens them and what they can use. Then make it beautiful.

## Rank before you draw

1. List everything that can be on screen.
2. Score each from 1 to 10 by how much it should change what the player does next.
3. Spend size, brightness, saturation, contrast and motion in that order of score.
4. If two things shout equally and only one matters, quieten the other. Do not make the first louder.

Riot's designers give effects [importance scores from 1 to 10](https://realtimevfx.com/t/anatomy-of-a-league-of-legends-missile-part-2-what-are-we-communicating-with-our-vfx/13062) for the same reason, and the score can differ for the caster, allies and enemies.

## Read it in this order

1. **Silhouette.** Fill every character with black. You should still know who is who and which way they face. Valve [tested Team Fortress 2 classes this way](https://www.cs.princeton.edu/courses/archive/fall07/cos597B/papers/mitchell-team-fortress.pdf).
2. **Value.** Take a greyscale screenshot at real device size. Important things separate from the background by light and dark alone.
3. **Colour.** Pick one main hue, one support, one accent. Reserve the accent for things the player acts on. Keep full saturation to small areas.
4. **Detail.** Put it where the player should look, with plain space around it. Detail smaller than the game camera can show is noise.

Teams, danger and rarity must differ by shape or pattern as well as hue.

## Pick a style you can finish

- Choose rules, not references: "flat shapes, one light, no outlines, three hues per scene". Write them down where the next asset maker will see them.
- One consistent simple style beats mixed detailed ones. Mixed asset packs show most in scale, outline weight, texture density and lighting. Fix those four first.
- For generated or bought assets, normalise palette, scale and outline before they enter the game.
- The HUD follows the same rules as the world. `game-hud` shows how to take its look from there.
- A single shared palette texture gives low-poly scenes unity and cheap batching.

A cheap stylised 3D look, based on the approach in Valve's paper:

```glsl
float half_lambert = dot(N, L) * 0.5 + 0.5;          // dark side keeps its shape
vec3 lit = texture(ramp, vec2(half_lambert, 0.5)).rgb; // artist-painted falloff
float rim = pow(1.0 - max(dot(N, V), 0.0), 4.0);      // lifts it off the background
vec3 color = albedo * (ambient + lit * lightColor) + rim * rimMask * rimColor;
```

Push shadows toward a cool colour, not black.

## Lighting a space

- Light during blockout, not at the end. Go in passes: overall, the main path, encounters, then mood. ([Level Design Book](https://book.leveldesignbook.com/process/lighting))
- Light the exit as seen from the approach. Dimmer places read as optional.
- Give each light a visible reason to exist.
- Check characters against the brightest and darkest places they can stand.

## Performance

Budgets: 16.7 ms per frame for 60 fps, 8.3 ms for 120, 33.3 ms for 30. Hold a steady lower rate over an uneven higher one.

1. Measure on the weakest target device first.
2. Find out which side is slow. Shrink the window: a big gain means the GPU is filling too many pixels.
3. Fix the largest cost, then measure again.

- **Too many pixels:** cut transparent layers, screen-sized effects and shader work. Lower the 3D resolution and keep UI native.
- **Too many draw calls:** atlas, instance, share materials. A thousand sprites [should be one draw](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices).
- **Hitches:** create nothing during play. Pool objects, warm up shaders, load ahead.
- **Mobile:** full-screen post effects and screen reads are [especially slow](https://docs.godotengine.org/en/stable/tutorials/performance/gpu_optimization.html). Watch heat over ten minutes, not one.
- **Web:** handle `webglcontextlost`, cap device pixel ratio, avoid `readPixels` in play.

## If this happens, suspect this

| Symptom | Test | Fix |
|---|---|---|
| Player loses their character | Greyscale screenshot | Value contrast, rim light, ground shadow |
| Enemy types get confused | Flat black fill | Change outline or pose |
| Looks cheap | Screenshot beside a reference | Lighting, palette and spacing before more detail |
| Looks busy | Squint | Mute the background |
| Jumps are misjudged | Watch landings | Add a ground shadow |

## Done when

- [ ] Greyscale and silhouette checks pass at real device size.
- [ ] You looked at screenshots of the busiest moment, not the quietest.
- [ ] Nothing important is shown by hue alone.
- [ ] Frame time holds in the worst scene on the weakest device, or you have said it was not measured.

Realistic lighting, materials and camera image: [realistic rendering](references/realistic-rendering.md). Use it only if the project chose that tier in `aaa-production`.

Related: `game-hud`, `game-effects`, `game-ui-accessibility`, `level-design`, `game-modeling`, `world-building`, `aaa-production`.
