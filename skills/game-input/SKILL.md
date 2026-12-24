---
name: game-input
description: Design and implement controls for touch, keyboard, mouse and gamepad, including forgiveness windows, jump physics, dead zones, fixed timestep and input latency. Use when building or fixing controls, when players say a press was ignored or controls feel laggy or unfair, or when a game runs differently at different frame rates.
license: MIT
---

# Game input

Goal: the game does what the player meant, immediately, on whatever they are holding.

## Order of work

1. List the verbs. Put the most frequent verb on the easiest input.
2. Choose the main device and design for it. Do not port a gamepad to glass.
3. Get motion onto a fixed timestep.
4. Tune motion on the real device.
5. Add forgiveness where players just missed.
6. Measure latency.

Keep simultaneous demands low. If two thumbs are busy, nothing else can be required.

## Loop

Simulate in fixed steps, draw between them. After [Glenn Fiedler](https://gafferongames.com/post/fix_your_timestep/):

```ts
const DT = 1 / 60;
let acc = 0;
let last = performance.now() / 1000;
function frame() {
  const now = performance.now() / 1000;
  acc += Math.min(now - last, 0.25);        // do not try to catch up after a pause
  last = now;
  while (acc >= DT) {
    prev = cur;
    cur = step(cur, input.consume(), DT);   // presses wait here until a step uses them
    acc -= DT;
  }
  draw(lerpState(prev, cur, acc / DT));
  requestAnimationFrame(frame);
}
```

Never move by a fixed amount per frame. A 120 Hz phone will run the game at double speed.

## Jump from intent

Choose a height and a time to the top, then compute the rest (y up):

```ts
const riseGravity = (2 * height) / timeToApex ** 2;
const launchSpeed = (2 * height) / timeToApex;
const fallGravity = (2 * height) / timeToFall ** 2;   // a shorter fall feels firmer
```

Name the variable `timeToApex`. Confusing it with the whole jump's time makes gravity wrong by four times.

## Forgiveness

Players feel cheated by near misses the game could have allowed. Celeste is the well-known example, and [its designer explains the ideas](https://maddymakesgames.com/articles/celeste_and_forgiveness/index.html).

| Window | What it does | Start with |
|---|---|---|
| Coyote time | Jump still works just after leaving a ledge | 0.1 s ([Celeste's value](https://github.com/NoelFB/Celeste/blob/master/Source/Player/Player.cs)) |
| Input buffer | A press just before landing counts | 0.1 to 0.15 s |
| Corner correction | Slide past a corner you barely clipped | A few pixels |
| Kind hitboxes | Hurt area smaller than the art, pickups larger | 70 to 80% and 120 to 150% |
| Snap and assist | Aim or drop goes to the likely target | Strong on touch, optional on pad |

```ts
coyote = grounded ? COYOTE_S : Math.max(0, coyote - dt);
buffer = jumpPressed ? BUFFER_S : Math.max(0, buffer - dt);
if (coyote > 0 && buffer > 0) {
  vy = launchSpeed;
  coyote = buffer = 0;                      // clear both, or one press jumps twice
}
```

Store windows in seconds, not frames. Widen them until complaints stop, then check that experts do not find it mushy. In competitive games, give everyone the same help and say what it is.

## Touch

- Use the object itself as the control: drag the thing, flick the ball. Avoid drawing a gamepad if you can.
- Main controls at least 44 x 44 pt, with invisible padding beyond that. ([Apple](https://developer.apple.com/design/human-interface-guidelines/game-controls))
- If you need a stick, spawn it where the thumb lands and let it follow.
- Use relative drags for steering so the finger does not cover the target.
- Show press states around the finger, not under it.
- Decide what happens on release, on a slide off the edge, and on a cancel.
- Keep clear of the home indicator, the notch and the edges where system gestures start.
- Design for a hand holding the phone. Test one-handed, both hands, and on a tablet.

## Keyboard and mouse

- Bind movement to physical keys (`event.code`) so other layouts work, and show the label the player's own keyboard uses.
- Track down and up yourself. Ignore key repeat.
- Clear all held keys on blur or a hidden tab, or characters run forever.
- Allow rebinding.

## Gamepad

Use a round dead zone, rescaled so motion starts from zero. After [Josh Sutphin](https://www.gamedeveloper.com/business/doing-thumbstick-dead-zones-right):

```ts
function stick(x: number, y: number, inner = 0.15, outer = 0.95) {
  const m = Math.hypot(x, y);
  if (m < inner) return { x: 0, y: 0 };
  const k = Math.min(1, (m - inner) / (outer - inner)) / m;
  return { x: x * k, y: y * k };
}
```

- A dead zone per axis makes aim stick to the cardinals.
- Godot's default action dead zone is [0.5](https://docs.godotengine.org/en/stable/tutorials/inputs/controllers_gamepads_joysticks.html). Set it yourself.
- On the web, read `navigator.getGamepads()` every frame. A pad appears only after a button is pressed, so prompt for one.
- Show icons for the device last used, and switch at once when it changes.

## Browser setup

- Pointer events for everything. Track each `pointerId`, capture on down, and treat `pointercancel` as a release.
- `touch-action: none` on the play surface only, so the rest of the page can still zoom.
- Stop the page from scrolling, selecting text and opening long-press menus inside the play area.

## Latency

- Measure it. Film the finger and the screen at 240 fps and count frames from press to first change.
- Older console tests suggest [about 67 ms is a good ceiling at 60 fps](https://www.gamedeveloper.com/design/measuring-responsiveness-in-video-games). Measure each action, because attacks and turns can differ.
- Common causes: wind-up animation, smoothed input, one extra frame between reading and using input, a deep render queue.
- For anything over the network, show the player's own action at once and correct later. See `multiplayer-and-social`.

## If this happens, suspect this

| Players say | Suspect |
|---|---|
| "I pressed it!" | No buffer or coyote time, or a press lost between steps |
| "It ran on its own" | Missed key up, blur or pointer cancel |
| "It's faster on my phone" | Movement per frame |
| "I can't aim diagonally" | Per-axis dead zone |
| "My thumb's in the way" | Absolute touch control, or the action is under the hand |

## Done when

- [ ] Same speed and jump height at 30, 60 and 120 fps, checked by a test.
- [ ] No stuck input after switching tabs, taking a call or unplugging a pad.
- [ ] The main verb works one-handed on a phone, if phones are a target.
- [ ] Holds and button mashing have an alternative.
- [ ] Someone has used the real device. A simulator does not test thumbs.

Related: `game-feel`, `game-hud`, `game-ui-accessibility`.
