# High-end effects

For tier B and C in `aaa-production`. The rules in the main skill still come first: an effect says something, in three stages, and stays readable.

## What makes effects look AAA

Not more particles. These, in order:

1. **They belong to the scene.** Same light, same wind, same fog. Smoke gets darker in shadow.
2. **They touch things.** Sparks bounce, blood lands, footprints stay, water ripples.
3. **They have layers.** Flash, core, debris, smoke, light, sound, mark on the ground, shake. Each has its own timing.
4. **They leave something behind.** Burns, puddles, dust that settles.
5. **The world reacts.** Grass flattens, cloth lifts, lights flicker, people flinch.

## Lessons from Ghost of Tsushima

Matt Vainio, lead effects artist, wrote up [how it was done](https://blog.playstation.com/2021/01/12/how-stunning-visual-effects-bring-ghost-of-tsushima-to-life/). For most of the project the effects team was two people. What to copy:

- **One wind for everything.** Particles, trees, grass, cloth and ropes all read it. It also became the way to guide the player.
- **Local wind sources.** Sword swings blow out candles. Campfires push falling leaves upward. Characters scatter small animals.
- **One system that follows the camera.** They first grew hundreds of leaf emitters in the forests. Then they replaced them with one that reads a map of what grows here. It was cheaper and more accurate, and it corrected itself when the forests moved.
- **Small creatures as particles** that react to people nearby.
- **Mud and blood build up on characters** from what they do.
- **Beauty over realism** in duels.

Bill Rockenbeck's [talk on the wind](https://www.gamedeveloper.com/design/using-vorticles-to-simulate-wind-in-i-ghost-of-tsushima-i-), as reported, adds that they chose large numbers over accuracy.

## Recipes

Times are defaults.

**Explosion**

| When | Layer |
|---|---|
| 0 ms | One or two very bright frames, a light, a shock ring |
| 0 to 150 ms | Fireball, fast then slow. Sparks with trails |
| 0 to 400 ms | Ground dust outward. Debris that bounces |
| 150 ms to 3 s | Smoke, hot inside then grey, moved by wind |
| after | Burn mark, embers, small fires, falling dust |

Large explosions move slowly. Speed gives away the scale. Delay the sound with distance.

**Gun shot:** flash for one or two frames in a different shape each time, light, smoke that drifts on, ejected case, tracer on some shots, impact by surface: dust, sparks, splinters, water. The impact matters more than the flash, because that is where the player looks. An automatic weapon flashes many times a second, so keep the flash small and offer a reduced-flash setting. See the limits in the main skill.

**Rain:** the drops are the least of it. Wet, darker, shinier ground, ripples, splashes near the camera, drips from edges, sound on different surfaces, fog. Keep it off under roofs with a height map from above.

**Fire:** hot core, moving light that casts shadows, heat shimmer, embers, smoke. Animate its shape, not only its size.

**Magic:** choose one shape language, one or two colours, and a rule for how it moves. Use the same materials and layers as real effects, so it sits in the world.

## Simulation, baked or live

| Way | Good for |
|---|---|
| Image sheets baked from a simulation (flipbooks) | Smoke, fire, explosions. Cheap and reliable. Default |
| Image sheets with motion vectors | The same with fewer frames |
| Lit smoke from baked light directions (six-way lighting) | Smoke that fits changing light |
| Baked volumes | Close, slow, hero smoke. In Unreal, [Sparse Volume Textures](https://dev.epicgames.com/documentation/en-us/unreal-engine/experimental-features) are Experimental |
| Live fluid simulation | One hero effect. Unreal marks its fluids [Beta](https://dev.epicgames.com/documentation/en-us/unreal-engine/beta-features) |

## Destruction

1. Decide what may break and what the player learns from it. Everything else looks solid and is solid.
2. Break it in advance. Use large, medium and small pieces, uneven, following the material: wood splinters along the grain, concrete shows metal bars, glass radiates.
3. Hide the swap with a flash and dust.
4. Small pieces turn to particles. Large ones settle, then stop simulating, then fade or stay as plain meshes.
5. Limit how many pieces are live at once.
6. **Online:** the server decides that it broke and which large pieces block the way. Small debris is local and may differ.

In Unreal this is [Chaos Destruction](https://dev.epicgames.com/documentation/en-us/unreal-engine/chaos-destruction-in-unreal-engine).

## Performance

- Overlapping transparent layers near the camera cost most. Use fewer, larger, tightly cut sprites, and draw them at half resolution where you can.
- Set a budget and a priority for each effect. The player's own effects and warnings always play. Scenery drops first.
- Each quality level drops whole layers, not random particles. The warning must survive on the lowest.

From Epic's [Niagara guide](https://dev.epicgames.com/documentation/en-us/unreal-engine/scalability-and-best-practices-for-niagara):

- Every running system and emitter has a CPU cost, even when its particles are on the graphics card. Fewer systems is usually cheaper, though small ones are easier to skip when off screen.
- Use the graphics card for many particles and the CPU for a few.
- Pool short effects, set fixed bounds where they fit, and avoid warm-up.
- Put shared limits in Effect Types.

## Check

- Pause at each stage. Is it a good picture?
- Test over snow, at night, and in fog.
- Test ten at once, in the worst place, on the weakest machine.
- Turn the sound off, then the picture off. Each should still say what happened.
- Keep the flashing limits from the main skill. Bigger effects make them easier to break.
