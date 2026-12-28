# Game Craft Skills

Game design knowledge written for coding agents. Twenty-four skills that help an agent build games that are fun, easy to get into and good to play again, not just games that run, and then get them to players.

Each skill is a short working guide: what to do, in what order, sensible starting values, how to diagnose a problem, and how to tell when it is done. They work for web, iOS and Godot games, and most of the advice applies anywhere. Small stylised games are the default. High-end production in Unreal or Unity, and real-time online games such as shooters, RTS and MMOs, are there when you ask for them. So is building with no engine at all, for games that need their own.

## The skills

| Skill | Use it for |
|---|---|
| [game-craft](skills/game-craft/SKILL.md) | Start here. The brief, the order of work, and which skill to use |
| [finding-the-fun](skills/finding-the-fun/SKILL.md) | Prototyping, proving the core, deciding what to kill |
| [core-loops](skills/core-loops/SKILL.md) | Loops, decisions, rewards, economy, healthy reasons to return |
| [first-session](skills/first-session/SKILL.md) | The first minute, onboarding, tutorials |
| [skill-progression](skills/skill-progression/SKILL.md) | Difficulty curves, mastery, retries, assists |
| [game-feel](skills/game-feel/SKILL.md) | Motion, hitstop, shake, camera, juice |
| [game-input](skills/game-input/SKILL.md) | Touch, keyboard, mouse, gamepad, forgiveness, latency |
| [game-visuals](skills/game-visuals/SKILL.md) | Readability, art direction, lighting, frame rate |
| [game-effects](skills/game-effects/SKILL.md) | Particles, impacts, telegraphs, shaders |
| [game-animation](skills/game-animation/SKILL.md) | Characters that respond and look alive, from tweens to motion matching |
| [game-modeling](skills/game-modeling/SKILL.md) | 3D models, textures, LODs, from low-poly to AAA |
| [game-audio](skills/game-audio/SKILL.md) | Sound design, mixing, adaptive music, platform audio |
| [level-design](skills/level-design/SKILL.md) | Levels, encounters, pacing, wayfinding |
| [world-building](skills/world-building/SKILL.md) | Places, terrain, procedural placement, open worlds |
| [game-balance](skills/game-balance/SKILL.md) | Numbers, counters, comebacks, bot simulation |
| [game-hud](skills/game-hud/SKILL.md) | What is on screen during play: cutting it down, making it fit the world, phone to desktop |
| [game-menus](skills/game-menus/SKILL.md) | Title screen, lobby, shop, pause and results that look like the game, not a web page |
| [game-ui-accessibility](skills/game-ui-accessibility/SKILL.md) | Text, contrast, focus, settings, accessibility options |
| [multiplayer-and-social](skills/multiplayer-and-social/SKILL.md) | Playing together, families, invites, choosing sync or async |
| [game-networking](skills/game-networking/SKILL.md) | Netcode for shooters, RTS, MMOs and more: models, code, hosting, cost |
| [aaa-production](skills/aaa-production/SKILL.md) | The AAA option: quality tier, honest scope, engine, budgets |
| [custom-engine](skills/custom-engine/SKILL.md) | No engine: build your own small one, with tested starter code |
| [playtesting](skills/playtesting/SKILL.md) | Watching players, logging, deciding what to fix |
| [game-publishing](skills/game-publishing/SKILL.md) | Where to sell it, store pages, review, launch dates, prices, publisher deals |

## Install

The skills follow the open [Agent Skills](https://agentskills.io/specification) format, so any agent that supports it can read the folders in `skills/`.

For Claude Code:

```bash
claude plugin marketplace add jdconley/game-craft-skills
```

```bash
claude plugin install game-craft@game-craft-skills
```

Then ask for what you want ("the jump feels floaty", "new players quit in the first minute"), or start with `/game-craft:game-craft`.

## How to read the numbers

- **A number with a link** comes from that source. Often it is one game's value or one small study.
- **A number without a link** is a starting point chosen for this repo. Change it as soon as you see someone play.
- Where good sources disagree, the skill says so.

An agent can check that a game works. Only people can tell you whether it is fun.

## Where it comes from

The skills are original text based on freely readable talks, articles, courses, papers and documentation. See [sources](docs/sources.md) for credits and licenses, and the [reading list](docs/reading-list.md) for books that go deeper. No book text is included.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). MIT licensed.
