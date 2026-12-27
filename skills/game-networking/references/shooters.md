# Shooters

Two families. Pick one before you prototype.

| | Snapshot shooter | Prioritised updates |
|---|---|---|
| Others on your screen | Real, slightly old | Guessed forward from old data |
| Aim at | Exactly what you see. The server rewinds | Sometimes a little ahead |
| Suits | Up to dozens of players, ranked play | Large maps, vehicles, 60 to 100 or more. The ranges overlap |
| Examples | Counter-Strike, Call of Duty, Valorant, Apex Legends | Fortnite, Halo, Battlefield, Unreal by default |
| Weak at | Melee and body contact. Crowds | Exact hits. Related objects can arrive apart |

The split and examples follow [Fiedler](https://mas-bandwidth.com/choosing-the-right-network-model-for-your-multiplayer-game/). SnapNet, which sells a snapshot system, covers the same ground in its [architecture series](https://snapnet.dev/blog/netcode-architectures-part-3-snapshot-interpolation/).

## The four parts

1. **Predict yourself.** Move at once, then correct from the server.
2. **Smooth everyone else.** Draw them slightly in the past. Fiedler's rule is a buffer of about three times the gap between packets, plus time for jitter. He gets about [150 ms at 30 packets a second and 85 ms at 60](https://gafferongames.com/post/snapshot_interpolation/).
3. **Rewind for hits.** The server puts targets back [where the shooter saw them](https://www.gabrielgambetta.com/lag-compensation.html), then tests the shot.
4. **Cap the rewind.** Otherwise a very laggy player kills people long after they reached cover.

Work the cap out. It is the smoothing delay, plus the worst ping you support, plus a tick or two:

| Snapshots a second | Smoothing | Ping | Cap |
|---|---|---|---|
| 60 | 85 ms | 100 ms | about 220 ms |
| 30 | 150 ms | 100 ms | about 280 ms |

Set it lower than that and honest shots miss, because the server looks at the wrong moment. Above it, a laggy player has to lead the target, which is the point of having a cap. A cheater can claim an old view time, so compare each claim with that player's measured ping.

Working code: [prediction sample](prediction-sample.md).

Muzzle flash, sound and tracer play at once on the shooter's screen. Blood, damage numbers and the kill wait for the server.

## Tick rate

Riot tested this for Valorant with players who did not know the settings. Skilled players noticed [changes of about 10 ms](https://www.riotgames.com/en/news/peeking-valorants-netcode) in the advantage of the player rounding a corner. That is why they chose 128 ticks a second.

It is not free. At 128 ticks a frame has 7.8 ms. To fit more than three matches on one core, Riot's target is [2.34 ms per server frame](https://www.riotgames.com/en/news/valorants-128-tick-servers), down from 50 ms early on.

Defaults to start from:

| Game | Server tick | Snapshots sent |
|---|---|---|
| Casual or co-op | 30 | 20 to 30 |
| Competitive | 60 | 60 |
| Esport ambition | 128, only after profiling | 128 |
| 100 players | 20 to 30 | By distance |

## Server cost lessons from Riot

- Give each subsystem a time budget and graph it per change. Slow creep is otherwise invisible.
- Test with the machine full. One match alone ran at 1.5 ms. With 168 running it was 5.7 ms, because they share the cache.
- Hit tests need animation on the server. Theirs updates poses every fourth frame and blends between them, and stops when nobody can be shot.
- Polling every replicated variable was slow. Sending events was 100 to 10,000 times cheaper in many cases.

That last point has a price. Riot's [fog of war article](https://www.riotgames.com/en/news/demolishing-wallhacks-valorants-fog-war) says event-driven logic was a common source of bugs, because a player who could not see the event never learned the state. Use events for speed only where a later state update repairs a miss.

## Cheating

- **Wallhacks:** do not send hidden enemies. Riot first cast rays for every pair, which doubled frame time and made enemies pop in. A table of which map cells can see each other, worked out in advance, was both faster and more generous. Err towards sending slightly early.
- **Speed and teleport:** limit inputs to real time and validate movement.
- **Aimbots:** the server cannot see these directly. Log accuracy, reaction time and snap angles, and review reports.
- **Client anti-cheat:** Epic's [online services](https://onlineservices.epicgames.com/llms.txt) are free, work with any engine or store, and include Easy Anti-Cheat. Deeper tiers are paid. It adds to server authority and does not replace it.

## Matches

- One queue at first. See the arithmetic in `multiplayer-and-social`.
- Place servers by where players are. Fiedler advises [designing for a wide range of ping](https://mas-bandwidth.com/planning-server-locations-for-your-multiplayer-game/), such as 0 to 100 ms, before renting more regions. Every region splits the players.
- Fill empty seats with bots that use the same input path as players. They double as your load test.
- Keep each match in its own process. A crash then ends one match.
