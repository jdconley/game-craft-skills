---
name: game-menus
description: Design and restyle a game's title screen, main menu, lobby, garage or shop, settings, pause and results screens so they look and move like the game instead of a web page or app. Use when building or reviewing any screen outside of play, when menus feel webby, generic, flat or unlike the in-game HUD, when choosing menu layout, buttons, dialogs, transitions or selection states, or when a title screen needs more character. For what is on screen during play use game-hud; for text size, contrast and settings content use game-ui-accessibility.
license: MIT
---

# Game menus

Goal: the player is already in the game's world before the first round, and starts that round in one press.

## Know the default you will reach for

Coding agents build menus out of landing page parts. Signs of it:

- A centred column: logo, tagline, one filled button, two outlined ones.
- A card floating on the art, with rounded corners, a gradient, a blur or a soft shadow.
- Settings, shop and help as modals over a dimmed or blurred page, each with a grey X.
- A profile chip and a row of round icon buttons in the corners.
- Cards in a grid inside a panel, each with a badge.
- Everything fades. Hover changes only a colour, and pressing changes nothing.

If you see these, do not restyle the cards. The structure is what looks like a web page. Start again from the steps below.

## 1. Say what each screen is for

Masahiro Sakurai's point about interfaces is that [each has a different aim](https://sourcegaming.info/2016/11/24/the-aims-of-ui-sakurais-famitsu-column-vol-515/): a loud, crowded style can suit one game and shut newcomers out of another. Decide before drawing.

| Screen | The player wants to | Main action | Leave out |
|---|---|---|---|
| Title | Play | Play | News, long rules, anything needed once a month |
| Garage, shop | See it on, then choose | Equip | Stats nobody compares |
| Settings | Fix one thing and get back | None, changes apply at once | A Save button |
| Pause | Resume, or leave | Resume | The title menu again |
| Results | Know how it went, go again | Play again | A wall of numbers |

- One main action per screen, and it is [clearly the main one](https://indieklem.substack.com/p/8-better-designed-buttons).
- Put rare things behind one more press. Remove any screen that only leads to another screen.
- If two controls open the same thing, delete one.

## 2. Collect the parts you already have

A game with a HUD already has a menu style. Finish `game-hud` step 3 first if there is no HUD yet. Then list what play uses, and give each part a menu job:

```text
From play                          In menus
Lettering: ___                 ->  menu items, screen titles
Shape that means progress: ___ ->  level bar, loading, the main button filling
Shape that means a choice: ___ ->  icons beside items, options to pick
Solid surface, if any: ___     ->  the one board that holds longer text
Where names and values sit: ___->  the player's name and level, in the same place
Motion: arrives by ___, leaves by ___
New parts needed: ___          ->  aim for none, allow one
```

Worked example, from a snowplow game whose HUD is painted lettering, ski trail signs and strips of snow being plowed. "Play" became a plowed path running in from the edge of the screen. The other items became a trail sign plus lettering. The player's name went above the driver's head, where names float in play. Loading plowed the same path. Nothing new was drawn.

Studios treat this as real design work, not decoration:

- Nintendo's interface designers drew a [thick, uneven typeface for Splatoon](https://www.nintendo.co.jp/jobs/keyword/18.html) because no existing one fitted ink and street sport. The sequel added a thinner weight for longer text. (Japanese.)
- Persona's director says the menus are [made one by one, take a lot of time](https://kotaku.com/-metaphor-refantazio-persona-5-menu-ui-hashino-1851667088), and that an early version could not be read. The team then worked back toward simple and usable. Expect the same: go bold, then fix legibility.
- Critics who write about menus want them to be [the opening chapter](https://www.gamedeveloper.com/design/setting-the-tone-main-menus-are-the-game), built from the game's own assets, and [never a maze](https://www.gamedeveloper.com/design/thematic-storytelling-through-menu-design). These are opinion pieces.

## 3. Compose the title like a poster

- **One picture.** The scene, character or live game fills the screen. The menu belongs to it.
- **Items sit on the scene**, not in a box. Give them a rim or a solid shape so they read.
- **Break the column.** Follow a line the art or logo already has: a slant, a road, a shelf. Step each item along it.
- **Size shows rank.** The main action is at least 1.5 times the others and touches something: the screen edge, the character, the ground.
- **Leave the face and the action clear.** Nothing covers the character.
- **Attach what belongs to the character** to the character. Art gets cropped differently on every screen, so pin to the picture, not to the window:

```css
.title { container-type: size; position: absolute; inset: 0; overflow: clip }
.art {                                     /* a 16:9 picture that always covers */
  --w: max(100cqw, 177.78cqh);
  --x: .5; --y: .3;                        /* which part survives cropping; set per screen shape */
  position: absolute; width: var(--w); aspect-ratio: 16 / 9;
  left: calc((100cqw - var(--w)) * var(--x));
  top: calc((100cqh - var(--w) * .5625) * var(--y));
  background: url(title.webp) center / cover;
}
.art .name { position: absolute; left: 66%; bottom: 87%; translate: -50% }  /* over the head */
```

- **Phone portrait is its own poster.** Usually logo at the top, character in the middle, items at the bottom within thumb reach.

## 4. Give every item its states

| State | What the player sees |
|---|---|
| Rest | Reads as pressable from its shape alone |
| Focus, hover | A second object appears or moves: a marker, a path, a bigger size. Not colour alone |
| Pressed | Changes in the same frame, with a short sound or tap |
| Busy | The same item shows progress, and can be cancelled |
| Chosen | Marked by shape, and still marked while the player looks at others |
| Locked | Visible, previewable, says what opens it |
| New | A small mark until it has been seen |

- Apple's interface team wants the highlight [at once, even on a quick tap](https://developer.apple.com/videos/play/wwdc2018/804/), and a slide off the button to cancel. The touch area may be bigger than the drawing.
- Focus has to be [obvious at a glance](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/113). The default browser ring over game art is neither obvious nor yours. Replace it, never just remove it.
- Arrow keys, a stick and Tab all work. A single list [wraps from last to first](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/112), a grid does not. Start focus on the main action.
- Escape or B goes back from everywhere, and focus returns to where it was.

## 5. Open the next screen as an object

- **Swap, do not stack.** The board, map or door takes the menu's place in the scene. The scene stays sharp. No dimming, no blur.
- **One container at most**, and it is a thing from the world. Its title and close mark sit on its edge. Rows inside are separated by space.
- **Show the thing itself.** Choosing a paint repaints the machine. Choosing a character shows them. Text comes last.
- **Same place for the same thing.** Close, back and confirm do not move between screens.
- **If it scrolls, let it show:** cut a row in half at the bottom edge.
- **Results reuse the in-play standings**, larger, with one loud line on top and the way back in at the bottom.

## 6. Move it quickly

- Arrive and leave in the world's own way: slide, stamp, drop, plow. Not a cross-fade by default.
- One published range for menu tweens is [0.2 to 0.4 s](https://www.gameanalytics.com/blog/create-immersive-game-intros). Start at 0.2 s, and never make input wait for the animation.
- Give the scene one slow idle motion, such as weather or breathing. Stop it for reduced motion.
- A menu you drive around in is charming once and [slower every time](https://www.gameanalytics.com/blog/create-immersive-game-intros). If you make one, keep a direct way to start.
- A first-time player may skip the title altogether. See `first-session`.

## 7. Check it, including play

- Capture title, every board and results on the smallest phone in both directions, a large phone, a tablet, a desktop and an ultra-wide window. Use the longest name, a locked item, a full list and the busy state.
- **Play a round after every menu change.** Shared styles leak: a rule for the menu's name can resize every name in the HUD.
- Heavy type needs room. Descenders and outlines get cut off by boxes sized to the letters. Check "g", "y" and "Q".
- Run it once with a keyboard or pad only, and once with a screen reader.

## Tests

| Test | How | Pass |
|---|---|---|
| Same hand | Put the title, a board and a play screenshot side by side | A stranger says one artist made them |
| Swap | Change the logo to a budgeting app's | It looks absurd |
| Silhouette | Fill every control with solid black | You can still tell the main action, and not every shape is a rounded rectangle |
| One press | Launch as a returning player | In a round after one press |
| Three seconds | Show the title for three seconds, ask what they would press | The main action |

A person should do the first and last. If a fresh agent stood in, say so.

## If this happens, suspect this

| You see | Suspect | Try |
|---|---|---|
| "Feels webby" | Cards, modals, centred column | Step 2, then remove every container |
| Themed, still webby | New texture on the old layout | Step 3: change the structure |
| Menu and play look like two games | Menu styled first or alone | Build only from the HUD's parts |
| Beautiful, nobody finds Play | Everything is loud | One main action, quiet the rest |
| Lettering lost in the art | No rim, or busy art behind it | Outline, or move it to a calm area |
| Works on desktop, collides on a phone | Pinned to the window, not the picture | Step 3's crop, then a portrait layout |
| Feels dead | No pressed state, or it waits for a fade | Step 4 |

## Done when

- [ ] Every part on every menu also exists in play, or is the one new part you allowed.
- [ ] No card, blur, dimmed page or box inside a box.
- [ ] Focus, pressed, busy, chosen and locked all look different without colour.
- [ ] All screens captured at every size in step 7, and nothing overlaps or is cut off.
- [ ] A round was played afterward and the HUD is unchanged.
- [ ] The same-hand and swap tests pass.

Related: `game-hud` for the look these borrow, `game-ui-accessibility`, `first-session`, `game-feel`, `game-audio`.
