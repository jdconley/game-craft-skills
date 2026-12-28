# Stack: libraries, transports, hosting

Checked 25 to 27 December 2026. This page goes out of date faster than the rest. Check status and price before you commit.

## By engine

| Option | Model | Good for | Know first |
|---|---|---|---|
| **Unreal, built in** | Server authority, prioritised updates | Shooters, co-op, zones | [Prediction is built in only for capsule-shaped characters](https://snapnet.dev/blog/netcode-architectures-part-4-tribes/). Vehicles and custom movement need your own |
| **Unreal, [Replication Graph](https://dev.epicgames.com/documentation/en-us/unreal-engine/replication-graph-in-unreal-engine)** | Same, with sorted lists | Around 100 players and many objects | A plugin. Needs C++ |
| **Unreal, [Iris](https://dev.epicgames.com/documentation/en-us/unreal-engine/iris-replication-system-in-unreal-engine)** | Newer replication core | Larger counts | Still marked Experimental in the 5.9 docs |
| **Unreal, [Mover](https://dev.epicgames.com/documentation/en-us/unreal-engine/mover-in-unreal-engine)** | Movement with rollback | Custom movement | Experimental. Meant to replace the character movement component in time |
| **[SnapNet](https://snapnet.dev/)** for Unreal | Snapshots or rollback | Competitive play | Commercial |
| **Unity, [Netcode for Entities](https://docs.unity3d.com/Packages/com.unity.netcode@1.6/manual/intro-to-prediction.html)** | Server authority, prediction | Shooters, many objects | Needs Unity's entity system |
| **Unity, Netcode for GameObjects** | Simple state sync | Co-op, party games | No match for the row above in fast ranked play. Our judgement |
| **[Photon Fusion](https://doc.photonengine.com/fusion/current/fusion-intro)** for Unity | Server or shared authority, lag compensation | Action games, fast start | Free for development, paid beyond a free tier |
| **[Photon Quantum](https://doc.photonengine.com/quantum/current/quantum-intro)** for Unity | Deterministic with rollback | Fighting, sports, RTS, brawlers | You write the game in its own system. Up to 128 players |
| **[Godot, high-level multiplayer](https://docs.godotengine.org/en/stable/tutorials/networking/high_level_multiplayer.html)** | Remote calls and state sync | Co-op, slower games | The page describes no prediction or lag compensation. Add your own or an add-on |
| **[Colyseus](https://docs.colyseus.io/)** | Rooms with state sync, Node.js | Browser and casual | Prediction is up to you |
| **[SpacetimeDB](https://spacetimedb.com/docs/intro/misconceptions/)** | Logic inside a database | Persistent worlds | Uses WebSocket. See [MMO](mmo.md) |
| **[Nakama](https://heroiclabs.com/docs/nakama/concepts/multiplayer/)** | Accounts, parties, matches, chat | The services around a game | Can also run simple server-side matches |
| **Your own engine** | Any. You control the state | Lockstep, rollback, dedicated servers without graphics | Take a transport from the list below. Never write encryption yourself. `custom-engine` |

Unreal 6 will drop the Actor framework that built-in replication belongs to. See `aaa-production` before you start a project that will take years.

## Transport

| Where | Use |
|---|---|
| Native | Your engine's own, or Valve's open source [GameNetworkingSockets](https://github.com/ValveSoftware/GameNetworkingSockets): reliable and unreliable messages, encryption, fake lag tools |
| Browser, client to server | [WebTransport](https://developer.mozilla.org/en-US/docs/Web/API/WebTransport_API). It has unreliable datagrams, and MDN lists it as working in the latest version of every major browser since March 2026. Keep a WebSocket fallback |
| Browser, player to player | [WebRTC data channels](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Using_data_channels) |
| Turns, chat, slow worlds | WebSocket is fine |

Do not split one game's traffic between [TCP and UDP](https://gafferongames.com/post/udp_vs_tcp/). Menus, shops and login over normal web requests are fine.

## Hosting

| Option | What it is | Price facts |
|---|---|---|
| **[Amazon GameLift Servers](https://aws.amazon.com/gamelift/servers/pricing/)** | Match servers that scale up and down | Traffic is free on newer machine types. Amazon's own example, a 5v5 shooter with 50,000 players at peak, is $111,567 a month without spot machines |
| **[Edgegap](https://edgegap.com/pricing)** | Starts a container near each match | By use: $0.00115 per vCPU minute, about $0.07 an hour, plus $0.10 per GB sent. Or a private 4 vCPU host from $79 a month |
| **[Gameye](https://gameye.com/blog/game-server-shake-up-2026/)** | Same idea | Advertises $0.07 per vCPU hour |
| **[Agones](https://agones.dev/site/docs/overview/)** | Open source, on your own Kubernetes | You run it |
| **[SpacetimeDB Maincloud](https://spacetimedb.com/pricing)** | Hosted SpacetimeDB | Free tier, then $25 a month plus use |
| **One rented machine** | A container and a process manager | Cheapest for tests and one region. You fix it at 3 a.m. |
| **A player hosts** | No server | Free. The host can cheat and the match ends when they leave |

Changes in 2026: Unity [ended its own Multiplay hosting](https://status.unity.com/info_notices/362941) at the end of March, and Hathora [closed on 5 May](https://gameye.com/blog/game-server-shake-up-2026/). The second link is a competitor's blog. It adds that another company relaunched Multiplay in July. Games on both services had to move. So:

- Ship the server as a normal Linux container with settings in environment variables.
- Put the host's SDK behind one small file of your own.
- Start the game on a second host once, before launch.

## Work out your cost

```text
matches at once    = players online at peak / players per match
machines at peak   = matches at once / matches per machine, from YOUR load test
monthly cost       = machines at peak x average use x 1.1 for spares x 730 hours x hourly price
traffic, GB an hour = players x kbps each x 0.00045
```

For average use, Amazon says 50% of peak is typical, but its own example uses 30%.

Traffic can cost more than the machine. Ten players at 256 kbps send about 1.15 GB an hour, which is $0.12 at $0.10 per GB. Add one more region if you need it, and people to look after it. A persistent world does not shrink at night, so use 100%.

## Test tools

- Fake lag, jitter and loss inside the game, on a key.
- Bots that run without graphics and send real input.
- One command that starts a server and four clients.
- A replay or packet log for every bug report.
