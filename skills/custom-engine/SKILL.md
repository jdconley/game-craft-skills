---
name: custom-engine
description: Build a game with no engine, or write your own small engine for one kind of game. Covers when it is worth it, what to write and what to borrow, languages, graphics APIs, the game loop, plain-data state, tools, consoles and performance by design. Use when someone says no engine, from scratch, raw, custom engine, own renderer, SDL, raylib, WebGPU, Vulkan or bare metal, or when the core idea is something engines do badly, such as huge simulations, voxels, full destruction or strict determinism.
license: MIT
---

# Custom engine

Goal: write the smallest amount of technology that makes this one game possible, and spend the rest of your time on the game.

"No engine" does not mean no libraries. It means that you own the loop, the data and the build, and nothing decides them for you.

This is a full option, and the advice in every other skill still applies. Tell the owner the odds first. [Tyler Glaiel](https://www.gamedeveloper.com/game-platforms/how-to-make-your-own-game-engine-and-why-), who builds custom engines, guesses that 99% of games fit an existing one. The advice there: get experience making games before you try, and expect 3D to be much harder than 2D. Then respect the choice.

## Is it right for this game?

Good reasons. Most are on Glaiel's list too. The examples are ours:

| Reason | Example |
|---|---|
| The idea does not fit an engine | Teardown. Everything is a volume of small cubes, and there are [no triangles in the world](https://80.lv/articles/teardown-developer-breaks-down-multiplayer-and-voxel-destruction-tech). Its maker said an engine would have meant [rewriting large parts of it](https://softwareengineeringdaily.com/wp-content/uploads/2024/12/SED1772-Teardown.txt), but was not sure which way was easier in the end |
| Extreme numbers of one thing | Factorio's [belts](https://www.factorio.com/blog/post/fff-176) |
| You make one kind of game, again and again | Noel Berry, of Celeste, works in C# on SDL3 with [small tools made for each game](https://www.noelberry.ca/posts/making_games_in_2025/) |
| Exact control: replays, rollback, tiny downloads, odd hardware | Fighting games, web games, handhelds. Our judgement |
| Independence for many years | No forced updates, fees or changes of terms |
| You want to learn, or you enjoy it | A fair reason. Say it out loud and plan for it |

Poor reasons, also from Glaiel: to beat Unreal at everything, to be a "real programmer", or to save time on the first game.

Use an engine instead when you need realistic humans, large hand-made 3D worlds, many artists working at once, or a fast launch on many consoles. `aaa-production` compares them.

**Between the two:** keep an engine for windows, tools and ports, and write only the special system yourself. Tiny Glade began in Bevy and still used [a modified version of it](https://80.lv/articles/exclusive-tiny-glade-developers-discuss-bevy-proceduralism-publishers-cozy-games/) for its objects, but its two developers wrote their own Vulkan rendering. Check this option before the full one.

## The one-page plan

```text
The one thing this engine does better than any other:
The largest number it must handle:   ___ of ___ at ___ ticks a second on ___
It will never do:                    (list at least five things)
Platforms, now and later:
Language, and who else must be able to work on it:
Borrowed:                            platform, sound, fonts, physics, ...
Written by us:
First playable by:                   (default: one week)
```

If you cannot fill in the first line, use an engine.

## Rules

1. **Make the game at the same time.** Glaiel calls this the only unbreakable rule. A feature enters the engine because the game needs it this week.
2. **Test the scary part first.** Build the largest number or the strange renderer as a rough test before anything else. If it fails, you lose days.
3. **Borrow the dull parts.** Windows, gamepads, sound output, fonts, image files. [What to use](references/parts.md).
4. **Split it in two.** The game is plain data and rules. The host is window, drawing, sound and files. The game never calls the host.
5. **Fixed tick, smooth drawing.** Same input, same result.
6. **State is data.** Numbers and handles, not pointers and objects that own each other. Then save, replay, rollback and code reload are cheap.
7. **Allocate at start.** Fixed arrays and per-frame scratch memory. Fewer bugs, no stutter.
8. **Shape the data for the main job.** See [specialised engines](references/specialised.md).
9. **No general solutions.** Write it plainly twice. Make it shared the third time (default).
10. **Never rewrite the engine in the middle of a game.** Keep a list of what annoys you. Fix it between games. This is Glaiel's habit too.

## Order of work

[The starter](references/starter.md) has tested code for steps 1 to 3 in C, and for steps 1 and 2 in the browser.

1. Window, clear colour, clean exit. Build with one command.
2. Fixed tick, input, one moving box.
3. Replay check: run the same input and compare one number with the last known good one. Put it in your automatic build.
4. **The scary part**, at full scale, ugly.
5. The toy: is it pleasant? `finding-the-fun`. Stop here if not.
6. Sprites or meshes, sound, text.
7. Tools: debug drawing, a tweak panel, reload of assets while running.
8. One complete level or match, start to finish.
9. A build on every target platform. Then on every change.
10. The rest of the game.

The starter covers steps 1 to 3, so they go fast. Step 4 decides the project.

## Things engines gave you for free

Decide on each one before launch. "Not needed" is a good answer. Forgetting is not.

- Gamepads, remapping, several players on one machine: `game-input`
- Fullscreen, several screens, odd shapes, high-density screens, losing focus, sleep and wake
- Text in every language you sell in, including shaping and right to left, and an input box for typing
- Scaling, subtitles, and support for screen readers: `game-ui-accessibility`
- Losing the graphics device, driver bugs, old graphics cards
- Crash reports with symbols, logs, and a save that survives a crash
- Save file versions
- Store features: achievements, cloud saves, overlay
- Installers, signing, patches: `game-publishing`

Default: keep a third of the schedule for this list.

## Consoles

- You need an approved account and a development kit from each maker. No library changes that.
- SDL3 [lists](https://wiki.libsdl.org/SDL3/README-platforms) Switch, Switch 2, PlayStation 4 and 5 as separate versions for approved developers, and has Xbox support in the public code.
- C, C++, Rust and C# can all get there, but ask what others have shipped before you choose. Many consoles do not allow code made while running. Berry reports that C# built ahead of time now works on the main ones.
- **Graphics is the hard part of a port.** SDL's public pages name Vulkan on Switch and Direct3D 12 on Xbox for its GPU interface, and [say nothing about PlayStation](https://wiki.libsdl.org/SDL3/CategoryGPU). Ask its maintainers what the private versions cover. If you wrote to one graphics API yourself, expect to write another.
- Keep every system call and all drawing in the host. Then a port changes the host, not the game.

## Speed

- Write the budget per part of the frame, and show it on screen from week one.
- Measure on the weakest machine you support. [Tracy](https://github.com/wolfpld/tracy) shows a frame in detail. [RenderDoc](https://renderdoc.org/docs/index.html) shows what the graphics card did.
- Improve the method before the code, and the code before adding threads. Factorio found that running trains, belts and power [side by side was slower](https://www.factorio.com/blog/post/fff-215), because the threads fought over the same memory.
- If the game must be deterministic, test with different numbers of processor cores. Factorio had a bug of that kind [for years](https://www.factorio.com/blog/post/fff-415).

## Working with agents

This suits agents well. Everything is text, builds are fast, and there is no hidden editor state.

- One command each to build, run, test and take a screenshot. Write them down for the agent.
- Run without a window: play a recorded input, print the state number and the time taken.
- Compare screenshots from fixed scenes after each drawing change.
- Turn on every compiler warning and memory check in test builds.
- Agents like to build general systems. Point them at rule 9 and the "never do" list.

## If this happens, suspect this

| Symptom | Suspect |
|---|---|
| Months in, no game | Rule 1. Freeze the engine and finish one level |
| Faster on a 144 Hz screen | Movement tied to drawing |
| Smooth, then a hitch | Memory allocation, file loading, or shaders compiled in play |
| Stutter at a steady rate | No blending between ticks |
| Replays differ | Clock, random numbers, uninitialised memory, order of threads, or floats across compilers |
| Black screen on one graphics card | An error your own card forgives. Turn on the API's validation |
| Adding one enemy means editing ten files | Copying is fine twice. By now, make it data |
| Works in tests, slow with real content | You tested with too little |

## Done when

- The one special thing runs at full scale on the weakest machine.
- A new person, or a new agent, can build and run it with one command.
- Replays match on the same build. With lockstep, rollback or shared replays, they match on every platform you ship.
- Every item in "for free" has a decision next to it.
- The engine contains nothing that the game does not use.
- You could throw the engine away and still be proud of the game.

Related: `game-craft`, `finding-the-fun`, `aaa-production`, `game-networking`, `game-input`, `game-publishing`.
