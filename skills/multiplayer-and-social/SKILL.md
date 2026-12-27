---
name: multiplayer-and-social
description: Design and architect games people play together, including same-device, party, family, asynchronous and real-time online play, matchmaking, kindness and netcode choice. Use when adding multiplayer, choosing sync or async, designing lobbies and invites, mixing ages or skill levels, or fixing lag and desync.
license: MIT
---

# Multiplayer and social play

Goal: people have a good time together, which starts with them actually being able to meet.

## First question: will anyone be there?

Daniel Cook's [queue arithmetic](https://www.gamedeveloper.com/design/what-i-ve-learned-about-designing-multiplayer-games-so-far) is sobering. If players wait at most 30 seconds, one queue needs roughly 2,880 daily players. Every extra mode or rank splits that again.

So for a small game, prefer them in this order:

1. Same device or same room.
2. Private room by link or code.
3. Taking turns at different times, or racing ghosts.
4. Drop-in rooms that are also fun alone, with bots in empty seats.
5. Matchmaking with strangers, last. One queue, short rounds, something to do while waiting.

Design the lobby of one before the lobby of eight.

## Invites

- From "want to play?" to playing in as few steps as you can count. Count them.
- Let guests play before making an account.
- Links must survive installing the app, or fall back to a short code people can say aloud.
- Show the host that someone is arriving.
- Offer a rematch with the same people in one tap. The second session together is the hard one to get.

## Match the design to trust

- Strangers: help each other without depending on each other. Side by side, overlapping roles, no way to spoil it.
- Friends: roles that need each other, tight timing, bluffing, teasing.
- Give people a path between the two. ([Raph Koster, the trust spectrum](https://www.gamedeveloper.com/design/the-trust-spectrum))

## Kindness by design

- Make helping easy, visible and good for the helper as well.
- Avoid scarce shared loot, individual rankings inside a team goal, and pointing at the weakest player.
- Start with fixed phrases, pings and emotes. Open chat needs moderation, reporting and blocking, and far more care with children. Check the law where you ship.
- Do not use guilt to bring people back.

Based on the [Kind Games](https://lostgarden.com/2023/07/08/kind-games-designing-for-prosocial-multiplayer/) design paper, which argues from examples rather than controlled tests.

## Families and mixed skill

- One-sentence rules. First laugh inside a minute. Rounds of a few minutes.
- Give each person a real job. Two different jobs can suit a gap in age better than one shared job.
- Handicaps per player, set quietly: more time, bigger targets, a head start.
- Nobody sits out for long. Give eliminated players something to do, or do not eliminate.
- Show each player what their action did for the others.
- Watch who gives the orders. If one person plays for everyone, split the information or add time pressure.

## Party games

- Join with a code in the browser. No install.
- One request at a time, few input types, and something funny on the shared screen.
- Aim for laughter over winning.

## Choose the network model early

For shooters, RTS, MMOs or anything else in real time, use `game-networking` for the model, code, hosting and cost. This is the short version.

| Game | Start with |
|---|---|
| Turns, words, cards, party | Authoritative server and plain messages |
| Action, mostly independent movement | Server authority, prediction, interpolation |
| Fighting or tight one-on-one | Rollback |
| Many units, few inputs | Deterministic lockstep |
| Races and time trials | Ghosts |
| MMO or shared world | Server authority, areas of interest, zones |

- **The server decides.** Clients send what they want to do, never what happened. Validate and rate-limit everything.
- **Hide information on the server.** Never send another player's hand to a client.
- **Prediction:** apply your own input now and number it. When the server's state arrives, start from it and replay the inputs it has not seen. Hold deaths and wins until confirmed. ([Gabriel Gambetta](https://www.gabrielgambetta.com/client-side-prediction-server-reconciliation.html))
- **Interpolation:** draw others slightly in the past, between two known states. Allow about [three send intervals](https://gafferongames.com/post/snapshot_interpolation/) of buffer to survive loss.
- **Same rules everywhere:** share one simulation between client and server. Differences show up as snapping.
- **Rollback** needs fast save and restore, and logic that runs without drawing or sound. Adding it late is [very expensive](https://words.infil.net/w02-netcode-p5.html).
- **Browser:** WebSockets are enough for turns and party games. For fast action, one lost packet holds up everything behind it, so consider WebRTC or WebTransport.

Always handle: reconnecting mid-round, the host leaving, a player going idle, two tabs, an old client version, and a phone locking.

## Test

- Two real devices on different networks, with added delay, jitter and loss.
- Someone quits at the worst moment.
- A lobby of one, and a lobby with an odd number.
- A whole table of beginners.

## If this happens, suspect this

| You see | Suspect |
|---|---|
| Fun at the office, empty after launch | Queue arithmetic |
| People play once together | No rematch, no way to find each other again |
| Your character snaps back | Inputs not replayed, or client and server rules differ |
| Others stutter | Interpolation buffer too short |
| Weaker player goes quiet | One shared yardstick. Give different jobs or a quiet handicap |

## Done when

- [ ] A new pair gets from invite to playing in under a minute.
- [ ] The game is worth opening when nobody else is online.
- [ ] It survives a disconnect and a rejoin mid-round.
- [ ] No client can see or decide what it should not.
- [ ] It has been played by people who had something to say to each other.

Related: `game-networking`, `first-session`, `game-balance`, `game-input`.
