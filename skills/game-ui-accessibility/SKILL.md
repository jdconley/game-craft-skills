---
name: game-ui-accessibility
description: Design game HUDs, menus, prompts and settings that are readable, reachable and accessible across phone, tablet, desktop and TV. Use when building or reviewing game UI, text size, contrast, touch targets, focus navigation, subtitles, settings or accessibility options.
license: MIT
---

# Game UI and accessibility

Goal: the right information, in the right place, at the right moment, for as many people as possible.

## Decide what is on screen

For each element, ask which decision it supports.

| Answer | Do |
|---|---|
| None | Delete it |
| Now and then | Show it when it changes, then fade |
| All the time | Put it near where the player is already looking |
| Emergency | Use two channels, for example an edge glow and a sound |

Prefer putting information in the world: a cracked shield, a slower limp, a brighter engine. Check that it still reads on the smallest screen.

## Defaults that must be right

Good defaults help more people than buried options.

| Thing | Minimum | Source |
|---|---|---|
| Phone text | 17 pt default, 11 pt smallest | [Apple](https://developer.apple.com/design/human-interface-guidelines/designing-for-games) |
| TV text at 1080p | 26 px body height | [Xbox 101](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-101-text-display) |
| Desktop text at 1080p | 18 px body height | Xbox 101 |
| Text contrast | 4.5:1, or 3:1 when large | [Xbox 102](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-102-contrast) |
| Main touch controls | 44 x 44 pt, more for action buttons | [Apple](https://developer.apple.com/design/human-interface-guidelines/game-controls) |
| Flashes | No more than 3 in any second | [WCAG](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) |
| Subtitles | 40 characters a line, 2 lines | [Xbox 104](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-104-subtitles-captions) |

Body height is measured from the bottom of a letter like "p" to the top of one like "h", so it is not the same as font size. Over a moving background, measure contrast against the worst area, and add an outline or a panel.

## Two channels for everything important

- Colour plus shape, icon or text.
- Sound plus something visible.
- Vibration only as an extra, since many devices have none.

Test it: play in greyscale, then play muted.

## Input

- Fire menu buttons on release, so that a slip can be cancelled. Fire time-critical actions on press.
- Offer an alternative to holding, mashing, multi-finger gestures and tilting.
- Allow remapping, and change every prompt to match.
- Match icons to the device in use.
- With a pad or keyboard: everything reachable, focus always visible, focus moves into dialogs and returns afterward.

## Menus

- From launch to play in one press for a returning player.
- Same action, same place, on every screen.
- Pause anywhere in solo and local play.
- Save settings at once and keep them.
- Word buttons as the result: "Play again", not "OK".
- Confirm only what cannot be undone.
- Respect safe areas, notches and TV edges. Lay out by anchor, not by pixel.

## Settings worth having first

1. Music, effects and voice volume.
2. Shake, flash and motion, each down to zero. Start from the system's reduced-motion setting.
3. Text size.
4. Controls: remap, sensitivity, left-handed layout.
5. Assists: speed, timing window, extra lives, aim help. Neutral names, no shaming, changeable at any time.
6. Vibration.

Make them reachable before the first round.

## Web and engine specifics

- A canvas is invisible to screen readers. Put menus, scores and settings in real HTML on top where you can, or build a parallel accessible layer.
- Keep UI at native resolution even if the 3D scene is scaled down.
- Test with long languages, large text and right-to-left if you will ship them.

## If this happens, suspect this

| You see | Suspect |
|---|---|
| Players miss low health | One channel only, or far from where they look |
| "I pressed it and nothing happened" | Small target, no press state, finger hiding the response |
| Fine on desktop, unreadable on a phone | Sized in raw pixels |
| Unreadable in one level only | Contrast checked on one background |
| Pad users get stuck | Focus lost after a dialog closes |

## Done when

- [ ] Checked at real size on the smallest and the farthest screen.
- [ ] Playable in greyscale, and playable muted.
- [ ] The whole UI works with one input device alone.
- [ ] Flash limiter on, and shake can be zero.
- [ ] Someone who needs these options has tried them, or you have said nobody has.

These guidelines are design help. Following them does not prove legal compliance. For wider coverage, see the [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/).

Related: `game-input`, `game-visuals`, `game-audio`.
