# Starter: a game with no engine

A small complete game in C, in three files. They are the parts every game needs: time, input, objects, drawing and a way to prove that nothing broke. Copy the shape into any language. For the browser there is a loop and a renderer, with a moving box as an example. You bring the game.

Tested before it was added here. The C code was compiled with GCC and Clang with warnings as errors, and tested with memory checks on. It ran in a real SDL3 window on a virtual Linux screen, and its replays matched across both compilers. The browser files ran in Chromium. It has not been run on a phone, a console, Windows or a Mac.

## The core

No window, graphics or clock in here. The whole game state is one plain block with no pointers in it. That one choice gives you saving, replays, undo, rollback and lockstep almost for free.

Everything that affects play is a whole number, because decimals can differ between compilers and processors. Before you add `sin`, `sqrt` or a physics library to the core, read the determinism rules in `game-networking`, `references/rts.md`. If you will never need the same result on two machines, floats are fine.

```c
// core.h    C11 or C++20
#pragma once
#include <assert.h>
#include <stdbool.h>
#include <stdint.h>
#include <string.h>

#define SECOND 1000000000ull                      // nanoseconds
enum { TICKS = 60, MAX_STEPS = 5, MAX_THINGS = 4096 };
enum { ONE = 256, WIDTH = 640 * ONE, HEIGHT = 360 * ONE };   // 256 units are one pixel

// Time. Whole numbers, so it never drifts. Returns how many ticks to run now.
typedef struct { uint64_t left; } Clock;

static inline int clock_advance(Clock *c, uint64_t ns) {
    uint64_t add = ns * TICKS;
    if (add > SECOND * MAX_STEPS) add = SECOND * MAX_STEPS;     // slow down, do not fall behind for ever
    c->left += add;
    int steps = (int)(c->left / SECOND);
    c->left %= SECOND;
    return steps;
}
static inline float clock_blend(const Clock *c) { return (float)c->left / (float)SECOND; }

// Input. A quick tap between two ticks still counts.
enum { LEFT = 1, RIGHT = 2, UP = 4, DOWN = 8, FIRE = 16 };     // room for 8 buttons, up to 128
enum { SECOND_KEY = 8, BUTTONS = (1 << SECOND_KEY) - 1 };      // shift by this for a second key
typedef struct { uint32_t held, pressed; } Input;

static inline void input_set(Input *in, uint32_t button, bool down) {
    if (down && !(in->held & button)) in->pressed |= button;
    if (down) in->held |= button; else in->held &= ~button;
}
static inline Input input_take(Input *in) {
    Input now = { (in->held | in->held >> SECOND_KEY) & BUTTONS,
                  (in->pressed | in->pressed >> SECOND_KEY) & BUTTONS };
    in->pressed = 0;
    return now;
}

// Objects. Fixed array, reused slots. A handle to a dead thing finds nothing.
enum { NOBODY, PLAYER, SHOT, ENEMY };
typedef struct { uint32_t index, gen; } Handle;
typedef struct { uint32_t gen, kind; int32_t next, x, y, vx, vy, size; } Thing;
typedef struct {
    uint32_t tick, seed, used, score;
    int32_t free;                                 // first free slot plus one, 0 for none
    Handle player;
    Thing things[MAX_THINGS];
} World;

static inline Thing *get(World *w, Handle h) {
    if (h.index >= w->used) return 0;
    Thing *t = &w->things[h.index];
    return t->kind != NOBODY && t->gen == h.gen ? t : 0;
}

static inline Handle spawn(World *w, uint32_t kind, int32_t x, int32_t y, int32_t size) {
    uint32_t i;
    if (w->free) { i = (uint32_t)w->free - 1; w->free = w->things[i].next; }
    else if (w->used < MAX_THINGS) i = w->used++;
    else return (Handle){ 0, 0 };                 // full. No thing ever has gen 0
    uint32_t gen = w->things[i].gen + 1;
    if (!gen) gen = 1;
    w->things[i] = (Thing){ .gen = gen, .kind = kind, .x = x, .y = y, .size = size };
    return (Handle){ i, gen };
}

static inline void destroy(World *w, Handle h) {
    Thing *t = get(w, h);
    if (!t) return;
    t->kind = NOBODY;
    t->next = w->free;
    w->free = (int32_t)h.index + 1;
}

static inline uint32_t roll(World *w, uint32_t below) {
    w->seed = w->seed * 1664525u + 1013904223u;
    return (uint32_t)((uint64_t)w->seed * below >> 32);
}

static inline void world_start(World *w, uint32_t seed) {
    memset(w, 0, sizeof *w);
    w->seed = seed;
    w->player = spawn(w, PLAYER, WIDTH / 2, HEIGHT - 40 * ONE, 16 * ONE);
}

static inline bool touching(const Thing *a, const Thing *b) {
    int32_t dx = a->x - b->x, dy = a->y - b->y, reach = (a->size + b->size) / 2;
    return dx < reach && dx > -reach && dy < reach && dy > -reach;
}

// The whole game. Same world and same input always give the same result.
static inline void world_tick(World *w, Input in) {
    w->tick++;
    Thing *me = get(w, w->player);
    if (me) {
        uint32_t go = in.held | in.pressed;
        me->vx = (!!(go & RIGHT) - !!(go & LEFT)) * 3 * ONE;
        me->vy = (!!(go & DOWN) - !!(go & UP)) * 3 * ONE;
        if (in.pressed & FIRE) {
            Thing *shot = get(w, spawn(w, SHOT, me->x, me->y - me->size, 4 * ONE));
            if (shot) shot->vy = -8 * ONE;
        }
    }
    if (w->tick % 20 == 0) {
        int32_t x = (int32_t)roll(w, WIDTH / ONE) * ONE;
        Thing *enemy = get(w, spawn(w, ENEMY, x, 0, 14 * ONE));
        if (enemy) enemy->vy = ONE + (int32_t)roll(w, ONE);
    }
    for (uint32_t i = 0; i < w->used; i++) {
        Thing *t = &w->things[i];
        if (t->kind == NOBODY) continue;
        t->x += t->vx;
        t->y += t->vy;
        if (t->kind == PLAYER) {
            if (t->x < 0) t->x = 0;
            if (t->x > WIDTH) t->x = WIDTH;
            if (t->y < 0) t->y = 0;
            if (t->y > HEIGHT) t->y = HEIGHT;
        } else if (t->y < -t->size || t->y > HEIGHT + t->size) {
            destroy(w, (Handle){ i, t->gen });
        }
    }
    for (uint32_t i = 0; i < w->used; i++) {      // simple pairs. Replace when you measure it slow
        if (w->things[i].kind != SHOT) continue;
        for (uint32_t j = 0; j < w->used; j++) {
            if (w->things[j].kind != ENEMY || !touching(&w->things[i], &w->things[j])) continue;
            destroy(w, (Handle){ i, w->things[i].gen });
            destroy(w, (Handle){ j, w->things[j].gen });
            w->score++;
            break;
        }
    }
}

// What to draw, blended between the last two ticks. Any renderer can use this list.
typedef struct { float x, y, size; uint32_t kind; } Quad;

static inline int world_quads(const World *before, const World *now, float t, Quad *out) {
    int n = 0;
    for (uint32_t i = 0; i < now->used; i++) {
        const Thing *b = &now->things[i], *a = &before->things[i];
        if (b->kind == NOBODY) continue;
        if (a->gen != b->gen || a->kind == NOBODY) a = b;     // new this tick, nothing to blend
        out[n++] = (Quad){ ((float)a->x + (float)(b->x - a->x) * t) / (float)ONE,
                           ((float)a->y + (float)(b->y - a->y) * t) / (float)ONE,
                           (float)b->size / (float)ONE, b->kind };
    }
    return n;
}

// One number for the whole state. If two machines disagree, their games differ.
enum { THING_FIELDS = 8 };                        // count again when you add a field. Use 4-byte fields
static_assert(sizeof(Thing) == THING_FIELDS * 4, "update THING_FIELDS, or a gap crept in");
static inline uint32_t world_hash(const World *w) {
    uint32_t hash = 2166136261u, word;
    for (size_t i = 0; i < sizeof *w; i += 4) {
        memcpy(&word, (const char *)w + i, 4);
        hash = (hash ^ word) * 16777619u;
    }
    return hash;
}
```

## The window

Everything that touches the machine. SDL3 gives you a window, input, sound and drawing. Swap the drawing for SDL's GPU interface when you need shaders. The core does not change.

```c
// main.c    cc main.c -o game $(pkg-config --cflags --libs sdl3)
#include <SDL3/SDL.h>
#include <SDL3/SDL_main.h>
#include "core.h"

static uint32_t button(SDL_Scancode key) {
    switch (key) {
    case SDL_SCANCODE_LEFT:  return LEFT;
    case SDL_SCANCODE_A:     return LEFT << SECOND_KEY;
    case SDL_SCANCODE_RIGHT: return RIGHT;
    case SDL_SCANCODE_D:     return RIGHT << SECOND_KEY;
    case SDL_SCANCODE_UP:    return UP;
    case SDL_SCANCODE_W:     return UP << SECOND_KEY;
    case SDL_SCANCODE_DOWN:  return DOWN;
    case SDL_SCANCODE_S:     return DOWN << SECOND_KEY;
    case SDL_SCANCODE_SPACE: return FIRE;
    default: return 0;
    }
}

int main(int argc, char **argv) {
    (void)argc; (void)argv;
    SDL_Window *window;
    SDL_Renderer *renderer;
    if (!SDL_Init(SDL_INIT_VIDEO) ||
        !SDL_CreateWindowAndRenderer("Game", 1280, 720, SDL_WINDOW_RESIZABLE, &window, &renderer)) {
        SDL_Log("Could not start: %s", SDL_GetError());
        return 1;
    }
    SDL_SetRenderLogicalPresentation(renderer, 640, 360, SDL_LOGICAL_PRESENTATION_LETTERBOX);
    SDL_SetRenderVSync(renderer, 1);

    static World now, before;
    static Quad quads[MAX_THINGS];
    static const Uint8 colour[4][3] = { { 0 }, { 90, 200, 255 }, { 255, 240, 150 }, { 255, 90, 90 } };
    world_start(&now, 1);
    before = now;
    Clock clock = { 0 };
    Input input = { 0 };
    Uint64 last = SDL_GetTicksNS();

    for (bool running = true; running;) {
        SDL_Event e;
        while (SDL_PollEvent(&e)) {
            if (e.type == SDL_EVENT_QUIT) running = false;
            if (e.type == SDL_EVENT_WINDOW_FOCUS_LOST) input.held = 0;      // no stuck keys
            if (e.type == SDL_EVENT_KEY_DOWN || e.type == SDL_EVENT_KEY_UP)
                input_set(&input, button(e.key.scancode), e.key.down);
        }
        Uint64 time = SDL_GetTicksNS();
        for (int steps = clock_advance(&clock, time - last); steps > 0; steps--) {
            before = now;
            world_tick(&now, input_take(&input));
        }
        last = time;

        SDL_SetRenderDrawColor(renderer, 16, 18, 28, 255);
        SDL_RenderClear(renderer);
        int n = world_quads(&before, &now, clock_blend(&clock), quads);
        for (int i = 0; i < n; i++) {
            Quad q = quads[i];
            const Uint8 *c = colour[q.kind];
            SDL_FRect box = { q.x - q.size / 2, q.y - q.size / 2, q.size, q.size };
            SDL_SetRenderDrawColor(renderer, c[0], c[1], c[2], 255);
            SDL_RenderFillRect(renderer, &box);
        }
        SDL_RenderPresent(renderer);
    }
    SDL_Quit();
    return 0;
}
```

On iOS and the web the system owns the loop. There, use SDL's [main callbacks](https://wiki.libsdl.org/SDL3/README-main-functions) instead of `for`.

## The check

Run it on every change, on every platform and compiler you ship. The numbers in the table came from our run. It fails if one differs. When you change the rules or the state on purpose, copy in the new numbers.

```c
// replay.c    cc replay.c -o replay && ./replay
#include <stdio.h>
#include "core.h"

static uint32_t play(uint32_t seed, int ticks, uint32_t *score) {
    static World w;
    uint32_t noise = seed, last = 0;
    world_start(&w, seed);
    for (int i = 0; i < ticks; i++) {
        noise = noise * 22695477u + 1;            // stand-in for a recorded player
        uint32_t held = i % 8 ? last : noise >> 16 & 31;
        world_tick(&w, (Input){ held, held & ~last });
        last = held;
    }
    *score = w.score;
    return world_hash(&w);
}

static const uint32_t expected[5] = { 0xf305c1b6, 0x88068106, 0x6514e28e, 0x1ffd7106, 0x33c542a3 };

int main(void) {
    int bad = 0;
    for (uint32_t seed = 1; seed <= 5; seed++) {
        uint32_t a, b, one = play(seed, 36000, &a), two = play(seed, 36000, &b);
        const char *result = one != two || a != b ? "CHANGES BETWEEN RUNS" : one != expected[seed - 1] ? "NOT AS EXPECTED" : "ok";
        printf("seed %u  score %u  hash 0x%08x  %s\n", seed, a, one, result);
        bad += *result != 'o';
    }
    return bad != 0;
}
```

In a real game, save the seed and one `Input` per tick to a file while people play. That file is your bug report, your replay and your performance test. It only plays back on the same rules, so store the build version in it.

## In a browser

The same loop with no library. Bring the game in one of two ways: write the core in JavaScript, or compile the C core to WebAssembly. WebGL2 draws every box in one call. `tick(input)` runs the game and `quads(blend)` returns `[x, y, size, colour]` for each thing, as one flat list of numbers with the colour as an index from 0 to 3.

```js
// host.js
const TICK = 1000 / 60, MAX_STEPS = 5;

export function createRenderer(canvas, width, height) {
  const gl = canvas.getContext("webgl2", { alpha: false });
  if (!gl) throw new Error("This browser has no WebGL2");
  const shader = (type, text) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, "#version 300 es\nprecision highp float;\n" + text);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, `
    layout(location = 0) in vec4 box;
    uniform vec2 view;
    flat out int kind;
    void main() {
      vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1) - 0.5;
      vec2 p = (box.xy + corner * box.z) / view * 2.0 - 1.0;
      gl_Position = vec4(p.x, -p.y, 0, 1);
      kind = int(box.w);
    }`));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, `
    flat in int kind;
    out vec4 colour;
    void main() {
      vec3 c = kind == 1 ? vec3(.35, .78, 1) : kind == 2 ? vec3(1, .94, .59) : kind == 3 ? vec3(1, .35, .35) : vec3(1);
      colour = vec4(c, 1);
    }`));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.uniform2f(gl.getUniformLocation(program, "view"), width, height);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  gl.vertexAttribDivisor(0, 1);                    // one entry per box, not per corner
  gl.clearColor(0.06, 0.07, 0.11, 1);
  let data = new Float32Array(4096);

  return (boxes) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (boxes.length > data.length) data = new Float32Array(boxes.length * 2);
    data.set(boxes);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STREAM_DRAW, 0, boxes.length);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, boxes.length / 4);
  };
}

export function run({ tick, quads, draw, keys }) {
  const down = new Map(), pressed = new Set();       // by key, so two keys can share a button
  addEventListener("keydown", (e) => {
    const name = keys[e.code];
    if (!name || e.ctrlKey || e.metaKey || e.altKey) return;            // shortcuts. So do not map these
    if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;       // and typing
    e.preventDefault();
    if (!down.has(e.code)) pressed.add(name);
    down.set(e.code, name);
  });
  addEventListener("keyup", (e) => {
    if (e.key === "Meta") down.clear();              // a Mac hides other key-ups while Cmd is held
    down.delete(e.code);
  });
  addEventListener("blur", () => down.clear());

  let last = performance.now(), left = 0;
  requestAnimationFrame(function frame(now) {
    left += Math.min(Math.max(now - last, 0), TICK * MAX_STEPS);
    last = now;
    for (; left >= TICK; left -= TICK) {
      tick({ held: new Set(down.values()), pressed });
      pressed.clear();
    }
    draw(quads(left / TICK));
    requestAnimationFrame(frame);
  });
}
```

The page, with one moving box:

```html
<!-- index.html    serve the folder, for example: python3 -m http.server -->
<!doctype html>
<meta name="viewport" content="width=device-width">
<style>body { margin: 0; background: #000 } canvas { display: block; margin: auto; width: min(100vw, 100vh * 16 / 9); aspect-ratio: 16 / 9 }</style>
<canvas></canvas>
<script type="module">
  import { createRenderer, run } from "./host.js";
  const canvas = document.querySelector("canvas"), draw = createRenderer(canvas, 640, 360);
  const fit = () => {                                // real pixels, so it is sharp on any screen
    const w = Math.round(canvas.clientWidth * devicePixelRatio), h = Math.round(canvas.clientHeight * devicePixelRatio);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  };
  let x = 320, before = x;
  run({
    keys: { ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" },
    tick({ held, pressed }) {
      const go = (name) => held.has(name) || pressed.has(name);
      before = x;
      x = Math.min(Math.max(x + (go("right") - go("left")) * 3, 0), 640);
    },
    quads: (t) => [before + (x - before) * t, 320, 16, 1],
    draw(boxes) { fit(); draw(boxes); },            // resize just before drawing, or it flickers
  });
</script>
```

A lost graphics context, touch and gamepads are missing. `game-input` covers the last two.

## What to add, in order

1. Textures and one shader, so a box becomes a sprite or a mesh.
2. Sound. Let the tick write a short list of what happened, such as "hit" and where. The host reads the list and plays the sounds.
3. Loading: read files at start. Stream only when that is too slow.
4. Debug drawing and a tweak panel.
5. Reload of assets, then of code, while the game runs. The state is one block, so it survives a code reload as long as its layout did not change.
6. Whatever your game is really about.

## Limits of this sample

- Copying the whole state on every tick is fine at this size, about 130 KB. For a large world, copy only positions, or keep a list of changes.
- Checking all pairs is fine for hundreds of things. For more, use a grid.
- A saved state is tied to its layout. Give real save files a version number.
- The time loop follows Glenn Fiedler's [Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/). The code is original.
