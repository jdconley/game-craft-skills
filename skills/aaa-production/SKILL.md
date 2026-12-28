---
name: aaa-production
description: Decide how far to push production quality and plan a game that looks and moves like a modern AAA title. Covers picking a quality tier, honest scope and team size, engine choice, the vertical slice, sourcing assets, frame and memory budgets, and pipeline checks. Use when someone wants AAA, realistic, cinematic or high-end quality, is choosing between Unreal, Unity, Godot and web, or is planning a large game with a small team or AI agents.
license: MIT
---

# AAA production

Goal: reach the highest quality you can finish, in the places players will notice.

This is an option, not an upgrade. A small stylised game can be better than a realistic one, and it is far likelier to ship. If nobody asked for high-end production, use `game-visuals` and stop here. If you only need to choose an engine, read that section and leave.

## Say the hard part first

- One publisher told the UK regulator that a major franchise cost $660 million to make, before marketing. The same 2023 report says AAA games can cost $200 million or more. ([80 Level on the CMA report](https://80.lv/articles/cma-report-reveals-aaa-games-could-cost-over-usd1-billion-to-make))
- "Made by 30 people" is usually half the story. Clair Obscur: Expedition 33 had a core team of about 30, but its own staff fill [less than half of the credits](https://www.pcgamer.com/gaming-industry/no-geoff-keighley-clair-obscur-expedition-33-was-not-made-by-a-team-of-under-30-developers-and-devs-say-repeating-the-myth-is-a-dangerous-path/). Animators, testers, actors and porting teams did the rest.
- Small groups do reach AAA quality in **one area**, with good systems. The [effects team on Ghost of Tsushima](https://blog.playstation.com/2021/01/12/how-stunning-visual-effects-bring-ghost-of-tsushima-to-life/) was two people for most of the project, with help from programmers and other artists. Three made the [nature assets in Horizon Zero Dawn](https://80.lv/articles/the-procedural-nature-of-the-horizon-zero-dawn). Both had a large studio around them.

So a solo developer with agents can reach AAA quality for a **small amount of content**. We found no example of the same for AAA quantity. Tell the owner this once, plainly, then help them pick.

## Pick a tier

| Tier | What it means | Choose when |
|---|---|---|
| **A. Stylised** (default) | One clear style, few assets, strong motion and sound | Small team, web or mobile, first game |
| **B. High-end, narrow** | Current-generation look and movement in one arena, one biome, or 20 to 60 minutes | You want AAA quality and have months |
| **C. Full AAA** | B, multiplied by dozens of hours or a large world | You have funding, leads for each craft, and years |

For almost everyone who asks for AAA, the answer is B. Write the tier in the game brief, with what you will not make.

Cheap ways to narrow B: night, fog, interiors, one weather, a small cast, helmets or masks instead of faces, creatures instead of crowds, short sight lines, a fixed or close camera.

Costly things to avoid until the slice works: open worlds, close-up talking faces, long hair, crowds, swimming, climbing anything, full destruction, and online play on top of these.

## Choose an engine

Checked December 2026.

| Engine | Good fit | Know first |
|---|---|---|
| **Unreal 5** | Realism, large worlds, shooters. Ready systems for geometry, light, animation and humans | Heavy projects and builds. See the warning below |
| **Unity 6, [HDRP](https://docs.unity3d.com/6000.3/Documentation/Manual/high-definition-render-pipeline.html)** | High-end PC and console with C#, for a game you ship soon | Unity [plans no new features for HDRP](https://unity.com/topics/render-pipelines-strategy-for-2026), only fixes and Switch 2 support. New work goes to its other pipeline, URP. For a long-running game, test URP first. You assemble more yourself. A paid plan is [required above $200,000](https://unity.com/pricing) in revenue or funding |
| **Godot 4** | Stylised to mid-range 3D, open source | Has [automatic LOD](https://docs.godotengine.org/en/stable/tutorials/3d/mesh_lod.html) and several [bounce light methods](https://docs.godotengine.org/en/stable/tutorials/3d/global_illumination/introduction_to_global_illumination.html). Test your densest scene first |
| **Web, three.js or PlayCanvas** | Tier A, instant play | Download size and memory decide the look. Unreal's own browser export is [Experimental](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-9-release-notes) and uses its mobile renderers, not the full desktop one |
| **None: write your own** | One special idea that engines do badly: huge simulations, voxels, full destruction, strict determinism | You own everything an engine gives for free. Not the way to match Unreal at realism. `custom-engine` |

**Warning for long Unreal projects.** Epic says Unreal 6 [will not include Blueprints or the Gameplay Framework](https://80.lv/articles/unreal-engine-6-will-not-include-blueprints-gameplay-framework), which means Actors, Pawns and the systems on top. Gameplay moves to the Verse language and a new scene system. Epic expects AI tools to convert projects. Early access is [planned for 2027](https://80.lv/articles/upd-unreal-engine-6-will-combine-uefn-and-ue-into-a-unified-engine), and the full release 12 to 18 months later. So:

- A game that ships on Unreal 5 is fine. Blueprints stay there.
- A live game or MMO meant to run for many years should plan for staying on 5 or for a costly move. Keep rules and saved data in plain code that does not depend on Actors.
- Do not wait for Unreal 6.

Also check the label on each feature. In the [5.9 docs](https://dev.epicgames.com/documentation/en-us/unreal-engine/experimental-features), Nanite Foliage, Mover, Iris and several others are **Experimental**, and Epic advises against shipping with those. Substrate materials and GPU processing for PCG are [Beta](https://dev.epicgames.com/documentation/en-us/unreal-engine/beta-features).

Read Epic's own licence page for the current royalty. We could not open it. A press report says the revenue level at which companies pay for seats [rose to $10 million](https://80.lv/articles/unreal-engine-5-9-is-here-with-ai-tools-browser-builds-new-license) with 5.9. That is about seats, not the royalty on games.

## Order of work

1. **Prove the game in grey boxes.** `finding-the-fun`. Realism makes every later change slower.
2. **Collect references.** Ten images for look, five clips for movement. Agree what "good" is.
3. **Make a beautiful corner.** One spot, one camera, final quality. No gameplay. It tells you the true cost per asset.
4. **Make a vertical slice.** Five to ten minutes of the real game at final quality, on the real target machine, inside the budgets.
5. **Count.** Hours per asset times number of assets. If it does not fit, cut content, not quality.
6. **Then** build tools and templates, and produce the rest.

Stop at step 4 and decide honestly. Most projects of this kind should shrink there.

## Make, buy or borrow

Spend your own effort on what the player looks at most: the main character, the hands or weapon, the main enemy, the signature place. Buy the rest.

| Source | Terms we read |
|---|---|
| [Poly Haven](https://polyhaven.com/license) | Public domain. Any use, no credit needed |
| [Fab](https://www.fab.com/eula) standard licence | Commercial use in any engine. No reselling the asset by itself |
| [Mixamo](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html) | Characters and motion, free for commercial games. Two-legged humanoids only |
| [MetaHuman](https://www.metahuman.com/license) | Any engine. Free below $1 million in yearly revenue. Above that you need an Unreal seat licence, even in another engine. Not for training or testing AI |
| [Game Animation Sample](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-animation-sample-project-in-unreal-engine), [Lyra](https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine) | Epic's free samples for movement and for a multiplayer shooter. Check the terms on their Fab pages |

Rules:

- Keep a list of every asset: source, licence, date, where it is used.
- Bought assets look bought when their scale, detail and colour differ. Run all of them through one material set and one lighting setup.
- **AI-generated models and motion:** good for blockouts, distant props and rough ideas. Check mesh, UVs, scale and licence like any other asset. We could not read the terms of the main services, so read them yourself. Stores may ask you to declare AI content (`game-publishing`).

## Budgets

Set these before making art. Defaults for tier B at 60 frames a second on current consoles or a mid-range PC, 16.7 ms in total:

| Part | GPU ms |
|---|---|
| Geometry and materials | 4 |
| Lighting, shadows, reflections | 6 |
| Effects and transparency | 2 |
| Post-processing and upscaling | 2.5 |
| Spare | 2.2 |

Give the CPU its own budget. Default: 12 ms at most on the main thread, of which 2 ms is animation, so there is room for spikes. Set a memory limit for textures, meshes, animation and sound from the weakest machine you support.

- Measure in the **worst** place, on the **weakest** machine you support, in a shipping build.
- Compile shaders ahead of time. Hitches on first use ruin an otherwise good release.
- Test on a hard limit for memory, not only for speed.

## Let agents do the checking

Agents are weak at judging beauty and good at never getting bored. Have them check every asset on import:

- Scale in metres, pivot, orientation, naming, triangle count, LODs, collision.
- UV overlap, texel density, texture sizes and compression, number of materials.
- Missing references, unused files, unknown licence.
- Fixed camera shots rendered on every change and compared with the last good set.
- Frame time along a recorded path, with a graph over time.

Unreal 5.9 adds [agent tools](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-9-release-notes) for profiling, world setup and assets. They are Experimental. Keep everything in version control that handles large files.

A person still has to look at the picture. Show them the shots.

## Where next

| Craft | Skill |
|---|---|
| Models, textures, LODs | `game-modeling` |
| Characters that move well | `game-animation` |
| Large or dense places | `world-building` |
| Light, materials, camera image | `game-visuals`, realistic rendering reference |
| Destruction, weather, fire, wind | `game-effects`, high-end reference |
| Online | `game-networking` |

## If this happens, suspect this

| Symptom | Suspect |
|---|---|
| Good assets, cheap-looking scene | Lighting, mixed scales, or no place for the eye to rest |
| "Looks like an asset pack" | No shared materials, no story in the placement |
| Looks great in stills, bad in motion | Animation, flicker, uneven frame time |
| Six months in and one room exists | No slice, no count, no cuts |
| Beautiful and dull | The grey box was never fun |

## Done when

- The tier is written down, with a list of what you will not make.
- A slice runs at the target frame rate on the weakest supported machine.
- Real hours per asset are known, and the full count fits the time you have.
- Every asset has a known licence.
- People who did not make it say it looks like a finished game, without being asked to compare.

Related: `game-craft`, `finding-the-fun`, `game-modeling`, `game-animation`, `world-building`, `game-networking`, `custom-engine`, `game-publishing`.
