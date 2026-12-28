# Specialised engines

The reason to do this at all. Find what your game does more of than any other, and shape everything around it.

## Method

1. Name the main job as a number: "200,000 items moving on belts, 60 times a second".
2. Work out the time for each: 16.7 ms divided by 200,000 is 83 billionths of a second. One trip to main memory costs roughly that much (our rule of thumb). So you cannot visit each item at a random place in memory.
3. Ask what can be **skipped**. What does not change? What can be worked out later? What can be handled as a group?
4. Lay out memory in the order you use it. See Robert Nystrom's chapter on [data locality](https://gameprogrammingpatterns.com/data-locality.html). In that test the same work was fifty times slower with bad layout.
5. Then use several processor cores, on data that does not overlap.
6. Then think about the graphics card.
7. Write the test that proves the number, and keep it running for ever.

## Lessons from shipped games

**Factorio: stop moving things.** Items used to be moved one at a time. The team [stored the gaps between items instead](https://www.factorio.com/blog/post/fff-176). When a belt runs, only the gap at the end changes, so a line of 200 items costs two small sums. They reported item movement 50 to 100 times faster, and expected 5 to 10 times for belts as a whole. No engine setting gives you that. It came from knowing the game.

**Teardown: one shape for everything.** Meshes know only their surface, so breaking them is hard. Dennis Gustafsson [made every object a block of small cubes](https://80.lv/articles/teardown-developer-breaks-down-multiplayer-and-voxel-destruction-tech), and used the same form for physics, drawing and light. Light is traced through a copy of the level with [one bit for each cube](https://blog.voxagon.se/2018/10/17/from-screen-space-to-voxel-space.html). The price: work on the technology began in 2017, and the gameplay was [not decided until about 2019](https://softwareengineeringdaily.com/wp-content/uploads/2024/12/SED1772-Teardown.txt).

**Teardown online: mix two models.** Sending the cubes was too much data. The server sends destruction as [commands that every machine applies in the same order](https://80.lv/articles/teardown-developer-breaks-down-multiplayer-and-voxel-destruction-tech), and physics as ordinary state. Joining late means replaying the commands, so it is switched off once there have been too many changes.

**Tiny Glade: own the picture.** The [two developers](https://80.lv/articles/exclusive-tiny-glade-developers-discuss-bevy-proceduralism-publishers-cozy-games/) needed heavy work on the graphics card that their engine did not offer then. So they replaced only the renderer.

## Shapes to start from

Suggestions of ours, not from one source.

| Game | Main data | Hard part to test first |
|---|---|---|
| Factory, colony, city | Arrays for each kind of thing. A grid of indexes. Sleep what is idle | Twice the largest base a player will build |
| RTS with thousands | Position and target arrays, whole numbers, one shared path map for each goal | 5,000 units through one gap, same result on two machines |
| Bullet hell, survivors | One flat array per kind, grid for hits, one draw call per kind | 20,000 on the weakest phone |
| Voxel world | Chunks of 16 or 32 cubes a side, with runs of equal cubes packed | Digging while running, with no hitch |
| Full destruction | Volumes, small physics bodies, a limit on live pieces | A whole building at once |
| Falling sand, fluids | Grid with two copies, active areas only | Full screen active |
| Fighting game | State under 100 KB (default), no allocation | Save, restore and run 8 ticks inside one frame |
| Large fast shooter | Fixed player array, 60 or more ticks, history for rewind | 100 bots on the real server |
| MMO server | One process per zone, a grid for who sees whom, no graphics | Twice the crowd in one place |
| Tiny web game | Under 100 KB in total (default), WebGL2 or a 2D canvas | First play in under two seconds on a phone |
| Strange space, 4D, portals | Your own coordinates everywhere | Drawing and collision that agree |

For the network side of any of these, see `game-networking`. With your own engine, rollback and lockstep become easier, because you control every bit of the state.

## High-end 3D without an engine

Possible, and the most costly path here. Be plain with the owner:

- One strong idea can look better than Unreal at **one thing**. Matching it at everything is out of reach for a small team.
- Pick a look that your data makes cheap: cubes, fields of distance, points, flat shading, one light.
- For a modern triangle renderer, the usual order is: load glTF, sunlight with shadows, physically based materials, light from the surroundings, tone curve, smoothing over time, culling on the graphics card. Expect months for a good version (our estimate).
- Put the characters last. Skinning, blending, IK and faces are a project of their own. `game-animation`.
- The craft in `game-modeling`, `game-visuals` and `game-effects` applies unchanged. The named engine features there do not.

## Traps

- An entity component system because others use one. Glaiel advises against a pure one without a clear need. Arrays per kind are simpler and often faster.
- A scripting language, node editor or plug-in system before a second person needs it.
- Supporting ten graphics cards you have never seen. Test early with real players' machines.
- Moving work to the graphics card and then reading it back in the same frame. The wait can cost more than you saved.
- Making it general "for the next game". The next game will tell you what it needs.
