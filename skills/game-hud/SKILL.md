---
name: game-hud
description: Design, audit and cut down the in-game HUD so it is minimal, looks like it belongs to the game's world, and works on phone, tablet and desktop. Use when adding or reviewing scores, timers, bars, minimaps, leaderboards, pointers, toasts, name plates or on-screen controls, when there is too much on screen, when elements overlap or cover the play, or when the HUD looks generic or like a web app.
license: MIT
---

# Game HUD

Goal: the player watches the game, not the interface. What little is drawn on top could only belong to this game.

## Know the default you will reach for

Coding agents build HUDs out of web app parts. It looks tidy in code and wrong in play. Signs of it:

- See-through dark cards with rounded corners, a blur and a soft shadow.
- Pills and chips: a small icon, a small label, a small value.
- A panel holding a row, holding a badge, holding a bar.
- One corner radius, one gap and one text size everywhere. Small grey capitals as labels.
- Every value in its own container, and every new feature adding one more.

If you see these, do not restyle the boxes. Start again from the steps below.

## 1. Audit what is there

Play to the busiest real moment. Capture it on the smallest phone, a tablet and a desktop window. Then list every element, including controls, name plates and world labels:

| Element | Decision it supports | Needed | Also shown at | Verdict |
|---|---|---|---|---|
| Own score | Push on or play safe | Always | Leaderboard row | Merge |
| Match code | None during play | Never | | Move to pause |

Count what the eye has to visit, not what the code calls a component. A plate with a name, a bar and a number is three.

In a browser, mark each element with `data-hud="name"` and run [hud-audit.js](references/hud-audit.js). It reports the count, share of screen covered, share of the middle covered, overlaps and nested boxes. Name plates and other labels in the scene count toward the total, but may cross the middle. In other engines, log each element's screen rectangle and compute the same.

Starting budgets for this repo, not published limits:

| | Phone | Tablet | Desktop, TV |
|---|---|---|---|
| Always on, controls included | 5 | 6 | 7 |
| Screen covered | 10% | 8% | 6% |
| Middle third covered | 0 | 0 | 0 |
| Overlaps | 0 | 0 | 0 |
| Boxes inside boxes | 0 | 0 | 0 |

For comparison, Epic's advice for mobile games is [no more than five or six active controls](https://dev.epicgames.com/documentation/fortnite/designing-for-mobile-in-fortnite) at once.

## 2. Cut

For each element, take the first answer that works:

1. **Delete it.** Ask whether it is [essential to the experience](https://www.gamedeveloper.com/design/off-with-their-huds-rethinking-the-heads-up-display-in-console-game-design), or only there because such games usually have one.
2. **Merge it** with the other place that shows the same fact.
3. **Put it in the world.** Status on the character, value on the thing that holds it, a pointer at the character's feet, danger on the ground.
4. **Show it on change**, then let it go.
5. **Show it on request:** pause, a held button, the end of the round.
6. **Keep it on screen.** It now costs one slot of the budget.

The world is not always better. In [tests with regular shooter players](https://www.yorku.ca/mack/ec2018.html), ammo read best on the weapon, health read best as a number on the HUD, and a route line on the ground did best for finding the way. Each display was tested alone. Competitive games in particular need [clear, unambiguous readouts](https://publications.lib.chalmers.se/records/fulltext/111921.pdf). Try the world first, then check that people can read it.

**Do not cut redundancy that helps people.** A *duplicate* is the same fact, for the same sense, in two places: your score on the board and again in a corner. *Redundancy* is one fact carried by different means in one place: colour plus shape, a flash plus a sound. Xbox asks for [at least two channels](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-103-additional-cues) for important information. Remove duplicates. Keep redundancy. If you hide something some players rely on, add a setting that keeps it on.

## 3. Take the look from the world

Do this before any layout. Look at the game's own art and fill this in:

```text
World has:   materials ___, signs and lettering ___, shapes ___, ways things move ___
Built from:  two or three of those, and nothing else
Lettering:   one display face; how it is made in this world (painted, stamped, stitched, lit)
Ink:         one main colour, one outline colour, one accent, used only for ___
Motion:      arrives by ___, changes by ___, leaves by ___
Never:       ___
```

Invented examples: a bakery game shows time as an oven dial and price in chalk. A diving game marks depth as painted bands on a rope. Neither HUD could be moved to the other game.

Published ones:

- Dead Space puts health on the suit and ammo on the weapon. Its UI lead's rule was to [simplify and hide](https://www.killscreen.com/how-dead-space-3-pulled-dieter-rams-and-instagram/).
- Breath of the Wild kept [only essential UI](https://www.thefamicast.com/2017/12/part-2-immersive-impressionable-ui.html): plain text, no borders, one warm white shared with the logo and box. It was made small, then given motion when something changed.
- Metroid Prime draws its HUD as the inside of the helmet, and God of War hid its HUD away from combat. Both are [Greg Wilson's examples](https://www.gamedeveloper.com/design/off-with-their-huds-rethinking-the-heads-up-display-in-console-game-design).

Fit matters more than cleverness. A hologram suits a spaceship and jars in a medieval village. If the world is plain and quiet, the right HUD is plain type in the right face and colour.

Test positions with grey shapes first and dress them last. The Last of Us team [worked in that order](https://kotaku.com/how-we-made-the-last-of-uss-interface-work-so-well-1571841317).

## 4. Build it flat

- **No containers by default.** Text sits on the scene. At most one level, and then it is an object from the world, such as a sign, a tag or a dial, not a panel.
- **Outline or solid shape for legibility**, never a see-through card. Use a heavy outline over busy scenes, and plain text only where the background stays calm.
- **One or two big numbers.** Make the main one at least twice the size of anything else. Everything after that is small or gone.
- **Drop the label** if place, shape or unit already says it. `1:24` does not need "TIME".
- **Say it with shape:** a dial that empties, a rope that shortens, three lamps that go out.
- **Change shows as motion** on the element itself: a bump, a flash, a tick. Then it rests.

```css
.hud-number {
  font: 900 56px/1 var(--display-face);
  font-variant-numeric: tabular-nums;     /* digits do not jiggle */
  color: var(--ink);
  -webkit-text-stroke: 10px var(--outline);
  paint-order: stroke fill;               /* without this the stroke eats the letters */
}
```

Half the stroke is hidden behind the fill, so 10 px shows as 5. [paint-order](https://developer.mozilla.org/en-US/docs/Web/CSS/paint-order) works on HTML text in current browsers. For UIKit, SwiftUI and Godot, see [outlined-text.md](references/outlined-text.md).

## 5. Lay out each screen as its own design

Shrinking the desktop HUD with media queries is not a phone layout. Apple's designers warn against [scaling the whole HUD](https://developer.apple.com/videos/play/meet-with-apple/243): anchor each group to an edge and keep its size and distance.

**Phone**

- Hold a phone and note what your thumbs hide. No information goes there.
- Frequent actions near the thumbs, menus at the top, [44 pt or larger](https://developer.apple.com/design/human-interface-guidelines/game-controls). Touch is [less accurate in the corners](https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php) than in the middle, so make corner buttons bigger. Try 64 pt.
- Grip varies. One [street study](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php) saw 49% one-handed, 36% cradled and 15% two-handed. It did not look at games, so watch your own players.
- Portrait: facts at the top, one thumb's actions at the bottom. Landscape: height is scarce, so never stack rows. Thumbs own both lower corners.
- Hide the stick until a thumb lands, and [hide actions that are not available](https://developer.apple.com/design/human-interface-guidelines/game-controls).
- One menu button holds everything rare: sound, camera, emotes, leave.
- Stay inside the safe area. On the web, use [`viewport-fit=cover`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport) with [`env(safe-area-inset-*)`](https://developer.mozilla.org/en-US/docs/Web/CSS/env).

**Tablet**

- Held at the sides, so controls go low on the left and right edges, not stretched across the bottom.
- Same elements as the phone. Text and controls keep a comfortable real size and do not grow with the screen.
- Choose the layout by [space available, not device name](https://developer.apple.com/design/human-interface-guidelines/layout). Split view can make a tablet as narrow as a phone.

**Desktop and TV**

- More room is not permission. Show the same elements, larger, at the edges, with the middle left to the game.
- An extra has to win its slot like anything else. The usual candidate is a map or standings, one of them, not both.
- No touch controls. Show key hints until the player has used the key, then drop them.
- On very wide screens, anchor to a central 16:9 area so nothing sits out of sight.
- On TV, Apple keeps content [60 pt from top and bottom and 80 pt from the sides](https://developer.apple.com/design/human-interface-guidelines/layout).

Text sizes and contrast are in `game-ui-accessibility`.

## 6. Messages

One place, one message at a time. Material Design has the same rule for its brief messages: [never stacked](https://m1.material.io/components/snackbars-toasts.html), and the old one leaves before the next arrives.

| Rank | Message | Where | How long (defaults) |
|---|---|---|---|
| 1 | Danger, act now | In the world or at the screen edge, plus a sound | While it is true |
| 2 | Result of the player's own action | Where it happened | 0.6 to 1 s |
| 3 | Goal changed | The message place | 2 to 3 s |
| 4 | News about others | The message place, only if free | 1.5 s |

- A higher rank replaces a lower one. Rank 4 is dropped, not queued.
- Merge repeats: one "+3", not three "+1".
- Throw away anything that is no longer true when its turn comes.
- Never cover a control or the player's character.
- Labels in the world collide too, and they move, so one screenshot will not show it. Rank them the same way. When two want the same spot, hide the lower one: a jam bar beats a hint about your next place.
- An open menu hides messages. Nothing should peek out from behind it.
- If missing a message would leave the player stuck, make it readable again in pause. Players should be able to [review goals at any time](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-109-objective-clarity).

## 7. Keep it small

HUDs do not get bad in one step. Each feature adds a box and nobody owns the total.

- Keep the audit table in the design doc, with the budget at the top.
- A new element names what it replaces, or shows why the budget should grow.
- Run the audit in a browser test at phone, tablet and desktop sizes, on a saved busy moment. Fail on any overlap, any nested box or a count over budget.

## Tests

| Test | How | Pass |
|---|---|---|
| Identity | Screenshot the HUD alone, with gameplay and logo hidden | It still names the game, or at least its world |
| Swap | Imagine it over an analytics dashboard, then over another game | It looks wrong in both |
| Squint | Blur the screenshot heavily | The character and one number stand out |
| Five seconds | Show a busy screenshot for five seconds, then ask "what is your score, and where should you go?" | Both right |
| Before and after | Same moment, same sizes, side by side | More game, no lost decision |

A person should do the five-second test. A fresh agent with no context can stand in for a first pass, but say that is what you used.

## If this happens, suspect this

| You see | Suspect | Try |
|---|---|---|
| "Way too much" on a phone | Desktop HUD shrunk to fit | Audit, then design the phone first |
| Looks like a web app | Boxes, pills, one text size | Step 3, then remove every container |
| Nice art, still busy | Restyled without cutting | Step 2 again |
| Two panels fight for a corner | No owner for that place | One element per corner |
| Player asks what the score is | Many numbers, one size | One big number |
| Desktop feels like a cockpit | Space was filled because it was there | Back to the phone's list |
| Nobody sees the change | Element is quiet, and stays quiet | Motion and sound when it changes |

## Done when

- [ ] Every element has a decision beside it, and no fact is shown twice.
- [ ] Phone, tablet and desktop each pass the budget at the busiest moment, with screenshots.
- [ ] No box sits inside another, and no overlap is reported.
- [ ] The identity and swap tests pass.
- [ ] Important cues still use two channels.
- [ ] Someone has held a real phone and played it, or you have said nobody has.

Related: `game-menus` to carry this look to the screens outside play, `game-visuals`, `game-ui-accessibility`, `game-input`, `core-loops`.
