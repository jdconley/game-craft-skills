# Realistic rendering

For tier B and C in `aaa-production`. Readability from the main skill still wins. A realistic game where the enemy cannot be seen is a bad game.

## Order of impact

If it does not look real, fix these from the top. New assets come last.

1. **Exposure and light ratio.** Bright and dark parts in believable proportion.
2. **Bounce light and contact shadow.** Things sit on the ground.
3. **Roughness variation.** `game-modeling`.
4. **Scale.** Doors, bricks and grass blades at true size.
5. **Air.** Distance fades. Light has something to pass through.
6. **Camera.** Sensible field of view, slight imperfections.
7. **Motion.** `game-animation`.
8. Asset detail.

## Lighting process

1. Turn off all effects after rendering. Use a plain grey material on everything.
2. Fix the exposure, so it does not hide mistakes.
3. One main light. Get its direction, height and softness right.
4. Sky or room bounce.
5. Local lights that have a visible source.
6. Materials back on. Then fog. Then colour grading, lightly.
7. Check on a poor screen and in greyscale.

- Light the play space for reading and the background for mood.
- Cool against warm separates planes.
- Darkness needs a readable edge. Rim light or a bright background behind the danger.
- Use a real photo beside the game. Compare values, not taste.

## Bounce light: choose one

| Method | Good | Cost |
|---|---|---|
| Baked | Best quality per millisecond. Phones, VR, fixed scenes | Slow to change. Nothing moves |
| Baked plus probes | Moving characters in fixed places | Some leaks |
| Live | Time of day, destruction, fast work | Current hardware, noise, tuning |

- **Unreal:** [Lumen](https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-global-illumination-and-reflections-in-unreal-engine) is live and on by default. Static lights do not work with it.
- **Godot:** [three main choices](https://docs.godotengine.org/en/stable/tutorials/3d/global_illumination/introduction_to_global_illumination.html). Baked LightmapGI for quality, VoxelGI for rooms, SDFGI for large outdoor scenes. The last two can leak through thin walls.
- **Unity:** baked or probe light in both pipelines. [HDRP](https://docs.unity3d.com/6000.3/Documentation/Manual/high-definition-render-pipeline.html) for the high end, though Unity [plans no new features for it](https://unity.com/topics/render-pipelines-strategy-for-2026).
- **Web:** bake it.

## Many lights in Unreal

[MegaLights](https://dev.epicgames.com/documentation/en-us/unreal-engine/megalights-in-unreal-engine) allows many moving lights with soft shadows. It needs hardware ray tracing. Its cost stays level, but noise grows when many lights reach the same pixel. Keep each light's range tight, merge close groups, and do not place lights inside walls. For the sun, Epic recommends ordinary lighting with Virtual Shadow Maps.

[Virtual Shadow Maps](https://dev.epicgames.com/documentation/en-us/unreal-engine/virtual-shadow-maps-in-unreal-engine) suit scenes built with Nanite. Without Nanite they are a poor fit.

## Geometry and materials

- Nanite, LODs and foliage: `game-modeling`.
- Unreal's Substrate allows layered materials such as wet paint on metal. Its page in the [5.9 docs](https://dev.epicgames.com/documentation/en-us/unreal-engine/substrate-materials-in-unreal-engine) says Beta. [80 Level's report on 5.7](https://80.lv/articles/unreal-engine-5-7-is-now-availabe) called it production-ready. Trust the page, test on your machines.

## Camera image

- Upscaling is normal now. Decide the internal resolution early, and check thin wires, hair, particles and text in motion.
- Motion blur: light, and with a switch. Offer switches for depth blur, grain, colour fringing and lens dirt too.
- Bloom only on things that are really bright.
- Generated frames smooth the picture. They do not make controls faster, and can add a little delay. Judge input at the true frame rate.
- Keep the interface at full resolution.

## Performance

- Profile the graphics card before changing anything. Name the most expensive pass.
- Usual suspects: shadows from many lights, overlapping leaves and smoke, full-resolution reflections, too many materials.
- Build Low, Medium and High as you go. Low should be planned, not broken.
- Uneven frame times are worse than a slightly lower rate. Log the slowest 1%.
- Build shaders before play begins.

## Check

- Five fixed camera shots, day and night, compared on every change.
- One minute of recorded play. Look for flicker, smearing and popping.
- Someone finds the enemy, the exit and the pickup in two seconds in each shot.
