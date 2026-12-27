---
name: world-building
description: Build game places that feel real, dense and worth exploring, from one small arena to an AAA open world. Covers world logic, scale, composition, landmarks, terrain, biomes, procedural placement, set dressing, environmental storytelling, streaming, LOD and world performance. Use when creating environments, terrain, cities, forests or open worlds, filling a level with detail, choosing hand-made or procedural content, or when a world looks empty, repetitive, flat or runs slowly.
license: MIT
---

# World building

Goal: a place that makes sense, guides the player without signs, and rewards looking.

`level-design` decides what happens and where. This skill turns that into a place. Never dress a level whose layout is still changing. [Throwing away finished art is expensive](https://book.leveldesignbook.com/process/blockout), and grey boxes are cheap.

## Size is a cost, not a feature

- Fix the time to cross the world and the time between interesting things. Work out the size from those.
- Default: something worth noticing every 20 to 40 seconds of travel, and something worth doing every one to two minutes.
- Players remember places, not square kilometres. One dense district beats an empty continent.
- Travel speed sets the size. A horse needs a bigger world than legs. A plane needs a different game.

## World brief

```text
One sentence:        a ___ place where ___ happened and people now ___
Physical rules:      climate, water, rock, light, what grows
Who lives here:      what they eat, make, fear, throw away
Built from:          three materials, and where they come from
Changed by:          the event that left marks everywhere
Signature view:      the picture on the box
Crossing time:       ___ minutes on foot
Play spaces:         list, with the size each one needs
Tier:                see aaa-production
```

When you do not know what to place, this answers it.

## Process

1. **Map on paper.** Regions, borders, roads, water. Each region has its own colour, shape, sound and danger.
2. **Grey world.** Real scale, real movement speed, landmarks as boxes, rough sun and main lights. Walk it. Cut what bores you.
3. **Beautiful corner** in one region at final quality.
4. **Rules** for what grows and gathers where.
5. **Fill** with those rules.
6. **Hand-dress** the places where players stop.
7. **Final light**, fog, sound, weather.
8. **Life**: movement, animals, people, reactions.
9. **Walk every path again** with the frame rate showing.

## Composition

- **Three sizes.** A few large shapes, some medium, many small. In clusters, with quiet space between.
- **Three depths.** Something near, the place you play in, something far. Fog separates them.
- **Landmarks** can be seen from far away, differ in outline, and stand where a decision is made. From any open spot the player should see at least one, so make them taller than what blocks the view.
- **Reveal.** Hide the view, then open it at a corner, a door or a hilltop.
- **Lead** with light, paths, slopes, moving things and contrast. The way forward is usually lighter.
- **Rest.** If everything is detailed, nothing is seen. Keep detail near goals and calm behind characters. `game-visuals`.

## Make it believable

- Water runs downhill, and paths follow it. Settlements need water, food and a reason.
- Things gather in corners and along walls. Feet wear the middle.
- Plants follow light, water and slope.
- Buildings have a way in, somewhere to sleep, and a place for rubbish.
- **Tell small stories with three objects.** A chair by a window, a cold cup, a packed bag. The player joins them up.
- Let the state of a place answer "what happened here, and how long ago?"
- Show danger before it matters.

## Hand-made or by rules

| | By hand | By rules |
|---|---|---|
| Use for | Landmarks, story places, combat spaces, first hour | Forests, rocks, grass, clutter, distant city |
| Risk | Takes for ever | Same everywhere |

Good worlds use both. In Horizon Zero Dawn, rules [place plants, rocks, effects, sounds and wildlife](https://80.lv/articles/the-procedural-nature-of-the-horizon-zero-dawn) around the player as they walk. Artists paint where a tree line runs or a road goes, and the rest follows. That report says three people made the nature assets.

Rules that make rules work:

- **Paint intent, compute detail.** Inputs are maps: height, slope, water, distance to road, "keep clear".
- **Same input, same result.** Fixed seeds. A tree must not move because someone edited a hill far away.
- **Grow in layers.** Large trees, then what grows under them, then ground cover, then debris.
- **Clear space** round paths, doors, fights and views.
- **Hand edits survive** a rebuild.
- **Check it by machine:** nothing floating, no blocked paths, no trees in houses.

Tools: Unreal's [PCG](https://dev.epicgames.com/documentation/en-us/unreal-engine/procedural-content-generation-framework-in-unreal-engine), [Houdini Engine](https://www.sidefx.com/products/houdini-engine/) for Unreal, Unity and Godot, or a small script of your own. A script is enough for tiers A and B.

Whole levels made by rules are a different design problem. Prove that the result is fun and always possible to finish (`game-balance` simulation).

## Terrain

- Start from real height data or simulated erosion. Pure noise looks like noise.
- Blend ground by slope and height, with sharp, uneven edges.
- Hide tiling with a large slow colour change and a second scale of detail.
- Use rock meshes for cliffs and overhangs. A height map cannot make them.
- Keep walkable slopes clearly different from slopes that are not.

## Large worlds, technically

**Stream it.** Only nearby parts are in memory.

- In Unreal, [World Partition](https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition-in-unreal-engine) cuts one level into squares and loads them by distance. Data Layers switch versions of a place, such as before and after a battle. Epic warns that it adds cost to small levels.
- Load ahead in the direction of travel. The fastest vehicle sets the distance.
- Test teleporting, falling, and turning back at a border.

**Draw less.**

- Combine far areas into one simple mesh (HLOD). Godot calls this [visibility ranges](https://docs.godotengine.org/en/stable/tutorials/3d/visibility_ranges.html).
- Instance repeated objects.
- Block long views on purpose: hills, bends, walls. It is good design and good performance.
- Grass and leaves are usually the costliest thing. Limit distance and overlap.
- Count unique materials in one view.

**Other traps**

- Far from the origin, positions lose precision and things shake. Use the engine's large-world option or move the origin.
- Save only what changed.
- Navigation data has to stream too. In Unreal the [partitioned version](https://dev.epicgames.com/documentation/en-us/unreal-engine/experimental-features) is Experimental.
- If it is online, the server's grid and the client's streaming are separate systems. `game-networking`.

## Bring it to life

- Everything moves in **one wind**: grass, trees, cloth, smoke, dust. In Ghost of Tsushima every system reads the same wind. Details in `game-effects`, high-end reference.
- Things answer the player: grass bends, birds leave, water ripples, people look up.
- Sound changes by region. Near, middle and far layers. `game-audio`.
- Time of day and weather multiply the places you already have. They also multiply testing.
- Build people from routines: walk, stop, look, talk. Six good ones beat sixty idle ones.

## If this happens, suspect this

| Symptom | Suspect |
|---|---|
| Feels empty | Too large, or detail spread evenly instead of in clusters |
| Players get lost | No landmark in view, or every direction equally bright |
| Looks random | Rules ignore water, slope and light |
| Looks repeated | Same rock at the same angle, visible tiling |
| Looks like a model kit | No dirt, wear or blending where objects meet the ground |
| Pretty but nobody stops | Nothing to find |
| Hitches while travelling | Streaming too late, or shaders compiled on arrival |
| Slow in one direction | Long view over the densest part |

## Done when

- A new player can say where they are and point to where they want to go.
- Every screenshot from the path has one clear subject.
- No stretch is longer than your limit without something to notice.
- Three people can tell what happened in a place without text.
- The worst view on the weakest machine holds the frame rate, and so does crossing the map at top speed.

Related: `level-design`, `game-visuals`, `game-effects`, `game-modeling`, `game-audio`, `aaa-production`.
