---
name: game-networking
description: Choose and build the netcode for real-time multiplayer games, including shooters, RTS, MMOs, fighting, racing and co-op. Covers network models, prediction, lag compensation, lockstep, interest management, sharding, transports, engine options, server hosting, cost, cheating and load tests. Use when starting any online game, picking a networking library or host, planning player counts, or fixing lag, rubber-banding, desync, bandwidth or server load.
license: MIT
---

# Game networking

Goal: every player sees a fair, responsive version of the same game, at a cost you can pay.

`multiplayer-and-social` decides who plays together and why. This skill decides how the machines agree. Do that one first. An empty server needs no netcode.

## Decide before you write gameplay

Changing the network model later means rewriting the game. Epic says the same about [adding multiplayer to a finished Unreal project](https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-overview-for-unreal-engine). Write these down first:

```text
Players per match or area:   typical, and worst case
Moving things in view:       players, AI, projectiles, physics objects
Contact between players:     shots from range, or blocks, parries, tackles, ball
Worst acceptable ping:       ___ ms round trip
Cheating matters:            no / some / ranked or real money
Late join and reconnect:     needed or not
What is saved, and when:     nothing / results / the whole world
Who pays for servers:        budget per month at ___ players
Platforms:                   native, console, browser
```

## Choose the model

| Game | Start with | Why | Read |
|---|---|---|---|
| Tactical or arena shooter | Server authority, snapshots, prediction for you, interpolation for others, lag compensation | Best aiming. The server decides every hit | [shooters](references/shooters.md) |
| Battle royale, large co-op shooter | Server authority, prioritised partial updates | Not everything fits in every packet | [shooters](references/shooters.md) |
| RTS with hundreds of units or more | Deterministic lockstep through a relay | You send orders, not units | [rts](references/rts.md) |
| Small-army tactics, MOBA | Server authority with snapshots | Few units, and hidden information stays hidden | [shooters](references/shooters.md) |
| Fighting, sports with contact, 2 to 8 players | Rollback | Both players act in the same moment | below |
| MMO, survival world | Server authority, interest management, zones, a saved world | No client may see or decide everything | [mmo](references/mmo.md) |
| Friends-only co-op | One player hosts, or shared authority | No server bill. Trusts players | below |
| Turns, cards, async | Plain server, any transport | Latency hardly matters | `multiplayer-and-social` |

Glenn Fiedler's [guide to network models](https://mas-bandwidth.com/choosing-the-right-network-model-for-your-multiplayer-game/) is the best single read here. It lists when to use and when to avoid each one. Two warnings from it are worth repeating:

- Do not promise a shooter that is also a frame-perfect fighting game. The two models conflict.
- Peer-to-peer lockstep without a relay invites lag switching. Avoid it.

**Rollback** runs ahead on guessed input, then rewinds and replays when the real input arrives. It needs a deterministic, fixed-tick game that can [save, restore and re-run several frames inside one](https://words.infil.net/w02-netcode-p5.html). Fiedler suggests 4 to 8 players as a sensible maximum and a small input delay of two or three frames. Physics-heavy games often cannot afford the replays.

**Shared authority** lets each machine own its own character. It is the cheapest way to convert a finished single-player game, and the easiest to cheat in. Keep it for friends and co-op.

## Rules for every model

- **The server never trusts a client.** Clients send intent ("fire, facing here"), never results ("I hit for 90"). Check rate, range, cooldown, ammo and ownership.
- **Do not send what a player should not know.** A hidden enemy's position in memory is a wallhack.
- **Simulate on a fixed tick**, separate from drawing. Variable steps [make client and server drift apart](https://www.riotgames.com/en/news/peeking-valorants-netcode).
- **Use UDP-style delivery for state that goes stale.** One lost packet on TCP [holds up everything behind it](https://gafferongames.com/post/udp_vs_tcp/).
- **State beats events for anything that must be right.** Send "door is open", not only "door opened". A player who joins late never got the event.
- **Keep the simulation free of rendering and engine objects.** Then you can run the server headless, run bots, and test on one machine. Albion Online's team credits [this split](https://unity.com/blog/albion-online-cross-platform-pvp-mmo-architecture) for its large battles.
- **Check every message before using it**: type, range, size, and that numbers are finite. One broken packet must not stop the server for everyone.
- **Let in only players with a ticket.** The login service gives a short-lived signed ticket, and the game server ignores traffic without one. Use a host or relay with flood protection.
- **Version the protocol** and refuse a mismatch with a clear message.
- **Buy the transport and the hosting.** Write only what makes your game different.

## Budget first

Work this out before writing code. If everyone sees everyone:

```text
server upload, bits per second = players x visible things x bytes each x updates per second x 8
100 players x 100 things x 20 bytes x 20 per second x 8 = 32 Mbps for the match, 320 kbps each
200 players, all in view                                = 128 Mbps, 640 kbps each
```

Doubling the crowd costs four times as much. That is why large games limit who sees whom.

For scale, Fiedler puts well-known shooters at about [256 kbps to 2 Mbps per client](https://mas-bandwidth.com/the-best-thing-thats-ever-happened-for-multiplayer-games/). Default target for a new game: under 256 kbps down per player.

**Packet size is a second limit.** Keep each packet under about 1,200 bytes (default). The example above is 2,000 bytes per update, so it would be split, and [losing one piece loses the whole update](https://snapnet.dev/blog/netcode-architectures-part-3-snapshot-interpolation/). Send less, or split it into parts that stand alone.

Then cut, in this order: things out of view, update rate by distance, fields that did not change, precision. Compare changes only with a state the client has confirmed. Fiedler's [compression walkthrough](https://gafferongames.com/post/snapshot_compression/) starts at 17 Mbps for 901 cubes and aims for 256 kbps.

## Build order

1. **One room, two clients, fake lag.** Test at 100 ms round trip with 2% loss from the first day (defaults). Never judge netcode on localhost.
2. **Your own movement** predicted and corrected. [Tested sample](references/prediction-sample.md).
3. **Other players** smoothed.
4. **One complete interaction**: a shot, an order, a trade. Decided by the server.
5. **Leave, crash, rejoin.**
6. **Bots at twice the planned player count**, on the machine you will really rent. Record tick time, bandwidth and memory.
7. **Only then** content, matchmaking and accounts.

Steps 1 to 4 are a prototype. If the game is not fun at 100 ms, change the design now: wind-ups, shorter reach, forgiving hits, less body contact.

## Stack and hosting

Libraries, engine status, browser transports, hosts and prices are in [the stack reference](references/stack.md). It was checked in December 2026. Two hosting services closed or changed hands in 2026, so keep your server a plain container that you can move.

## Measure

Log these for every session and show them on a debug overlay:

- Round trip, jitter and loss, per player.
- Server tick time: median, 95th and 99th percentile, against the budget.
- Bytes per second per player, split by type of message.
- Corrections per minute, and how large they were.
- Shots the client thought hit and the server refused.
- Joins, drops, reconnects, and why.

## If this happens, suspect this

| Symptom | Suspect |
|---|---|
| One player is always late to everyone else | Old inputs queued on the server after a stall. Drop the backlog |
| Your character snaps back | Client and server run different movement code or steps. Or inputs were lost. Send several recent inputs in each packet |
| Others stutter | Smoothing delay too short for the jitter, or snapshots applied on arrival |
| "I shot them and nothing happened" | No lag compensation, the rewind uses the wrong time, or its cap is shorter than smoothing plus ping |
| "I died behind cover" | Rewind limit too high, or a slow server tick |
| Fine with 10, dies at 60 | Everyone-sees-everyone cost. Filter by area |
| Speed hacks | Server runs every input it receives. Limit inputs to real time |
| Desync in lockstep | Unseeded random numbers, floats across machines, unordered collections, drawing code that changes game state |
| Works on native, freezes in the browser | WebSocket is TCP. Use WebTransport or WebRTC |
| Great in tests, bad at launch | Never tested with bots, one region only, or login is the bottleneck |

## Done when

- The model is written down with the reason, and the numbers above are filled in.
- It is playable at your worst acceptable ping with loss switched on.
- Bots at twice the expected load keep the server inside its tick budget.
- A modified client cannot move faster, see hidden things, or decide a hit. You tried.
- Players can drop and come back.
- You know the monthly cost at 10, 1,000 and 10,000 players online.

Related: `multiplayer-and-social`, `aaa-production`, `custom-engine`, `game-balance`, `game-input`, `playtesting`.
