---
name: game-modeling
description: Plan, build, texture and check 3D models for games, from low-poly props to AAA characters, weapons and environment kits. Covers blockout, high to low poly, retopology, UVs, texel density, baking, PBR materials, LODs, Nanite, collision, glTF export and AI-generated or scanned meshes. Use when making or importing 3D assets, setting polygon and texture budgets, or when models look wrong, blurry, faceted, plastic or run slowly.
license: MIT
---

# Game modeling

Goal: every model reads at the distance it is seen from, matches its neighbours, and costs no more than it is worth.

Works for both styles. If nobody chose a tier, assume stylised. Low-poly games use steps 1, 2, 4, 5, 7, 8 and 9, and skip the high-poly model and the bake. If all models share one small palette texture, ignore texel density. For realistic work, read `aaa-production` first and use every step.

## Write the asset brief

```text
Name and purpose:
Closest camera distance, and usual distance:
Real size in metres:
Moves or bends:           no / parts / skinned
How many on screen:
Must read as:             at ___ m in one second
Budget:                   ___ triangles, ___ textures at ___, ___ materials
Hero, standard or filler:
```

Most assets are filler. Spend little on them.

## Process

1. **Blockout.** Simple shapes at true scale, next to a character, in the engine, with the game camera. Fix proportions now. Test clipping and movement if someone wears or holds it.
2. **Silhouette.** Fill it with black. Is it still clear? Add shape here before adding surface detail.
3. **High-poly.** Large forms, then medium, then small. Stop when the next detail would not show at the closest distance.
4. **Low-poly.** Spend triangles on the outline and on places that bend. Flat areas need few.
5. **UVs.** Even texel density. Straighten what can be straight. Hide seams at hard edges and on unseen sides. Leave space between islands so that small texture sizes do not bleed.
6. **Bake** normals, occlusion and curvature from high to low. Look for skewed details and dark edges, under a moving light.
7. **Materials.** Base colour, roughness, metal, normal. See below.
8. **LODs and collision.**
9. **Check in the engine**, in the game's lighting, at the real distance. Not in the modelling tool.

## Numbers to start from

Texel density is how many texture pixels cover a metre. Keep it equal across a scene.

| Camera | Rough density |
|---|---|
| Top-down | 128 to 256 px per metre |
| Third person | 512 px per metre |
| First person | 1024 px per metre |
| Weapon in a first-person view | 12,000 to 17,000 px per metre |

The first three are from [Dennis Nollen's prop breakdown](https://80.lv/articles/001agt-props-for-games-sculpting-retopology-lods/). The last is from [Andrew Stokaliuk's weapon breakdown](https://80.lv/articles/breakdown-how-to-make-a-weapon-look-realistic-and-eye-catching), who gives 120 to 170 px per centimetre for AAA shooters. A gun fills a third of the screen, so it is a different case. His rifle needed 12 texture sets, so this is costly. For a small game, start at a quarter to half of it (our default) and judge it on screen. Both are one artist's practice.

Triangles, as defaults for tier B without Nanite:

| Asset | Closest LOD |
|---|---|
| Small prop | 200 to 2,000 |
| Hero prop | 5,000 to 20,000 |
| First-person weapon | 30,000 to 80,000 |
| Main character | 60,000 to 120,000 |
| Phone or web character | 3,000 to 15,000 |

Triangles are rarely the first limit today. Count materials, texture memory, overlapping transparent layers and skinned bones too.

## LODs and Nanite

- **Without virtual geometry:** Nollen removes about 25 to 30% of triangles at each step, for three or more steps. That is gentle. Our default is to halve them each step, and go further for things seen only from far away. Switch by size on screen. Check the outline as it changes.
- **Unreal with [Nanite](https://dev.epicgames.com/documentation/en-us/unreal-engine/nanite-virtualized-geometry-in-unreal-engine):** Epic advises turning it on wherever the platform supports it. It handles detail levels for you and accepts very dense meshes. You still pay for materials and instances, and it needs a fast drive. It does not support see-through materials, morph targets or VR, so glass and many faces need another path.
- **Leaves and grass:** cut-out textures and bending vertices suit Nanite poorly. [Nanite Foliage](https://dev.epicgames.com/documentation/en-us/unreal-engine/nanite-foliage) is still Experimental.
- **Godot** makes [LODs on import](https://docs.godotengine.org/en/stable/tutorials/3d/mesh_lod.html). Look at them before trusting them.
- **Far away:** a flat picture of the object (an impostor), or a merged mesh for a whole block (HLOD).

## Materials

- Metal is either yes or no. Rust and paint on it are not metal.
- Base colour holds no light or shadow. Real surfaces are rarely pure black or white.
- **Roughness carries the realism.** Vary it: fingerprints, wear at touched edges, dust on top, dirt in corners.
- Wear follows use. Ask who touches this and where.
- Build a small library of shared materials and masks. It saves memory and makes everything belong together.
- Check under three lights: noon, overcast, night with one lamp.

## Hard surface

- Nearly every real edge is slightly round. A sharp edge that catches no light looks fake.
- Model the outline and main seams. Put small screws and threads in the normal map.
- Stokaliuk bakes rounded edges from a shader instead of modelling them all, and says it saves one to four days on clean machinery.
- Give hidden parts less texture space.

## Characters

- Extra edge loops at shoulders, elbows, hips, knees, mouth and eyes. Test with extreme poses before texturing.
- Skin needs light passing through it. Eyes need a wet edge and a reflection.
- For realistic people, start with [MetaHuman](https://www.metahuman.com/license) instead of from nothing. Then change the face and clothes, or it will look like everyone else's.
- Hair is costly. Short, tied back or covered is a good design choice.

## Environment kits

- Choose a grid, such as 1 m or 2 m, and door, step and cover sizes from `level-design`.
- Pivots at corners. Pieces meet exactly.
- Test the kit in grey first. Build a room, a corridor, a corner and a stair.
- Hide repetition with large shape changes, decals, blended dirt and different light. Not with more unique pieces.

## AI-made and scanned meshes

Treat both as raw material:

1. Set real scale and orientation.
2. [Remesh or retopologise](https://docs.blender.org/manual/en/latest/modeling/meshes/retopology.html). Remove hidden shells and holes.
3. New UVs. Bake the original onto the clean mesh.
4. Remove light that was captured in the colour.
5. Match texel density and materials to the project.
6. Record the source and licence.

Do not animate a generated mesh before its edges follow the joints.

## Export

- [glTF](https://www.khronos.org/gltf/) is the open standard for web, Godot and exchange. Use the binary `.glb` form.
- For web and mobile, compress textures with [KTX2](https://www.khronos.org/ktx/). They stay compressed on the graphics card. PNG and JPEG do not.
- Apply scale and rotation. One unit is one metre, or whatever your engine expects.
- Shade smooth with custom normals, and use the same tangent method for baking and in the engine.
- Script the export and import. Hand-set options drift.

## If this happens, suspect this

| Symptom | Suspect |
|---|---|
| Looks like plastic | Flat roughness, perfect edges, no wear |
| Dark lines at edges | Hard edges without a UV split, or no padding |
| Lighting looks inside out | Normal map green channel is flipped |
| Sharp prop beside a blurry wall | Texel density differs |
| Looks tiny or huge | Scale, bevel size, or texture detail size |
| Collapses when bent | Edge flow or skin weights |
| Pops as you approach | LOD steps too large, or switching too close |
| Slow, though triangles are low | Too many materials, transparent layers or shadow casters |

## Done when

- It reads at its usual distance in one second.
- It sits beside three finished assets and none stands out by accident.
- Budgets are met, and measured in the engine.
- LODs, collision, names, pivots and licence are checked by a script.
- It looks right in three lighting setups.

Related: `aaa-production`, `game-visuals`, `game-animation`, `world-building`.
