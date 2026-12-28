# Parts: what to borrow

Checked 28 December 2026, mostly from each project's own readme. We did not build a game with each one. Read the licence before you ship.

## How low do you want to start?

| Level | You get | You write |
|---|---|---|
| **Framework:** [raylib](https://github.com/raysan5/raylib) (C), [MonoGame](https://github.com/MonoGame/MonoGame) or [FNA](https://github.com/FNA-XNA/FNA) (C#) | Window, input, sprites, sound. All three can draw 3D | Game, tools |
| **Platform layer:** [SDL3](https://wiki.libsdl.org/SDL3/FrontPage) (C, used from most languages), [sokol](https://github.com/floooh/sokol) (C) | Window, input, sound output, and one graphics interface over several | Renderer, assets, tools |
| **Graphics API directly:** Vulkan, Direct3D 12, Metal, WebGPU, WebGL2 | Full control | All drawing. Several times over if you ship on several systems |
| **Code-first engine:** [Bevy](https://github.com/bevyengine/bevy) (Rust) | An object system you can take alone | What you replace. Its own readme warns of missing features and breaking changes about every three months |

Default: SDL3. Start with a framework for a first engine or a small 2D game.

## Language

Use the one you know. [Glaiel's advice](https://www.gamedeveloper.com/game-platforms/how-to-make-your-own-game-engine-and-why-): learning a language at the same time doubles the difficulty.

| Language | For | Against |
|---|---|---|
| C or C++ | Every library, every console, most examples | Memory bugs. Turn on the checks |
| C# | Fast to write, reload while running | Memory clean-up can cause hitches. Reuse objects |
| Rust | Whole groups of bugs cannot happen | Slower to change your mind. Fewer console examples |
| Zig, Odin, Jai | Pleasant for this work | Young. Smaller help and libraries |
| TypeScript | The web, instant sharing | Hitches from memory clean-up. Keep hot data in typed arrays |
| Swift | iPhone and Mac with Metal | Little help elsewhere |

The remarks in the table are our judgement.

## Drawing

| Choice | Reach | Know first |
|---|---|---|
| **[SDL GPU](https://wiki.libsdl.org/SDL3/CategoryGPU)** | Vulkan, Direct3D 12, Metal | WebGPU is only in the development version, listed for 3.6, which was not out when we checked. So not for the web yet. No ray tracing or mesh shaders, and none planned soon. Each system wants its own shader format, and SDL has a separate tool to convert them |
| **[wgpu](https://github.com/gfx-rs/wgpu)** | Vulkan, Metal, D3D12, OpenGL, and the browser | Made in Rust, usable from C |
| **[bgfx](https://github.com/bkaradzic/bgfx)** | Direct3D, Metal, Vulkan, OpenGL | Older and widely used. Own shader language |
| **[WebGPU](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API) in the browser** | [Chrome, Edge, Firefox and Safari](https://web.dev/blog/webgpu-supported-major-browsers), but not on every system they run on | MDN still says limited availability. Needs HTTPS. Keep a WebGL2 version |
| **WebGL2** | Nearly every browser | No compute shaders |
| **Vulkan, D3D12, Metal directly** | Everything the card can do | Weeks before the first good picture. Choose it for ray tracing, mesh shaders or full control |
| **On the processor** | Anything with a screen | Low resolution, or a special look |

Avoid writing your own OpenGL renderer for a new desktop project. (raylib uses OpenGL too, but has done that work for you.) One of Tiny Glade's developers, who knew it well, judged that it [could not be shipped](https://80.lv/articles/exclusive-tiny-glade-developers-discuss-bevy-proceduralism-publishers-cozy-games/), because it behaves differently on each machine and tells you little when you are wrong. Teardown did ship on it, and later replaced it.

Writing a modern renderer? Read Sebastian Aaltonen's [No Graphics API](https://www.sebastianaaltonen.com/blog/no-graphics-api). It argues that much of the complexity in today's APIs serves old hardware, and shows what to rely on instead. [vkguide](https://vkguide.dev/) is a practical way into Vulkan.

## Everything else

| Need | Take |
|---|---|
| 3D physics | [Jolt](https://github.com/jrouwe/JoltPhysics), MIT. Used in Horizon Forbidden West. [Deterministic within limits](https://github.com/jrouwe/JoltPhysics/blob/master/Docs/Architecture.md): same calls in the same order, and a build option for different platforms |
| 2D physics | [Box2D](https://github.com/erincatto/box2d), MIT. Lists determinism across platforms as a feature |
| No physics | Often right. Boxes, circles and a grid are quick to write |
| Sound | [miniaudio](https://github.com/mackron/miniaudio), one file. [SDL_mixer](https://github.com/libsdl-org/SDL_mixer). FMOD or Wwise if a sound designer needs their editor. Those are commercial |
| Tools and debug panels | [Dear ImGui](https://github.com/ocornut/imgui). Made for tools, not for the player's menus |
| Images and fonts | [stb](https://github.com/nothings/stb), single files. Its readme says security fixes can be slow, so do not feed it files from strangers |
| 3D models | glTF with [cgltf](https://github.com/jkuhlmann/cgltf). Prepare meshes with [meshoptimizer](https://github.com/zeux/meshoptimizer) |
| Finding paths in 3D | [Recast](https://github.com/recastnavigation/recastnavigation). The big engines use it |
| Network transport | [GameNetworkingSockets](https://github.com/ValveSoftware/GameNetworkingSockets). `game-networking` |
| Levels | LDtk or Tiled for 2D, TrenchBroom for 3D. Berry names all three, and often writes a small one inside the game |

## Rules for borrowing

- Keep a copy of the source in your repository, at a known version.
- Wrap it in one file of your own, so that you can replace it.
- Prefer small libraries that you call to large ones that call you.
- Count them. Each is a thing to port and update.

## Assets

- Start by loading the original files at launch. Berry's pixel art game [loads everything in 0.4 seconds](https://www.noelberry.ca/posts/making_games_in_2025/).
- When that is slow, add one build script that converts them to a form you can load in one read.
- Name assets by a number made from the path. Report missing ones at build time.
- Watch the folder and reload what changed.
