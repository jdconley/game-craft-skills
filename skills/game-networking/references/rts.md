# Real-time strategy

An RTS has too many units to send. So send the orders and have every machine work out the same battle.

Age of Empires is the classic case. The team worked out that sending unit state would limit them to [about 250 moving units](https://www.gamedeveloper.com/programming/1500-archers-on-a-28-8-network-programming-in-age-of-empires-and-beyond). Sending orders let eight players fight with far more over a 28.8k modem.

## When not to use it

| Situation | Use instead |
|---|---|
| Few units in view. About 80 fit in 256 kbps at 20 bytes and 20 updates a second, more with compression | Server authority. Late join is easy and hidden units stay hidden |
| Ranked play where map hacks would ruin it | Server authority with area filtering, if the unit count allows |
| Physics decides fights and you cannot make it deterministic | Server authority |
| One huge shared world | [MMO](mmo.md) |

Lockstep gives every client the full game state. Map hacks are therefore always possible. A server that also runs the game can check results, but it cannot hide the map.

## How it works

1. Game time is cut into turns.
2. An order given now runs two turns later, on every machine.
3. Nobody runs a turn until it has the full set of orders for it, even if they say "nothing".
4. Every so often, compare a checksum of the game state.

Age of Empires used turns of about 200 ms and stretched them to suit the slowest machine and connection. Their players did not notice 250 ms of delay, found up to 500 ms playable, and disliked delay that *varied* more than delay that was long. So hold it steady, and answer the click at once with a sound and a marker.

Use a relay server, not direct connections. It keeps time: when a turn is due, it closes it with the orders it has and sends the same set to everyone, the sender included. A late player gets an empty turn and their order moves to the next one. So nobody can stall the match on purpose. It also avoids home router trouble. Fiedler names [StarCraft II](https://mas-bandwidth.com/choosing-the-right-network-model-for-your-multiplayer-game/) as an example.

## Determinism rules

- Fixed tick. Simulation separate from drawing.
- Whole numbers or fixed point for anything that affects play. Floats [can differ](https://gafferongames.com/post/floating_point_determinism/) between compilers and processors.
- One seeded random generator for the game, another for effects. Never mix them.
- Loop over arrays in a set order. Do not depend on the order of hash maps, threads, or finished jobs.
- Nothing in the simulation may read the clock, camera, screen size, language or frame rate.
- Engine physics and pathfinding are not deterministic unless their docs say so.

## Sample

Tested under Node with a relay and three players on delayed, uneven connections, one of them often late and one joining halfway. Checksums match on every turn. Adding one unseeded random number is caught on the turn it first matters.

```js
export const DELAY = 2;      // turns between giving an order and running it
const MAX_ORDERS = 50;       // per player and turn

// Small seeded generator, 0 to 65535. Keep its state inside the game state.
export function random(state) {
  state.seed = (Math.imul(state.seed, 1664525) + 1013904223) >>> 0;
  return state.seed >>> 16;  // the low bits repeat, so do not use them
}

// Whole numbers only. Add every field that affects play.
export function checksum(state) {
  let hash = 2166136261;
  const add = (n) => { hash = Math.imul(hash ^ n, 16777619) >>> 0; };
  add(state.seed);
  for (const u of state.units) { add(u.id); add(u.x); add(u.y); add(u.hp); }
  return hash;
}

// On the server. It alone decides which orders belong to which turn.
export class Relay {
  turn = 0;                  // the turn that is still open
  waiting = new Map();       // turn -> Map(player -> list of orders)

  constructor(players) { this.players = [...players].sort(); }

  // `player` comes from the connection, never from the packet.
  receive(player, packet) {
    const { turn, list } = packet ?? {};
    if (!this.players.includes(player) || !Array.isArray(list)) return;
    if (!Number.isInteger(turn) || turn > this.turn + 64) return;
    const at = Math.max(turn, this.turn);                 // late orders run next
    if (!this.waiting.has(at)) this.waiting.set(at, new Map());
    const slot = this.waiting.get(at);
    slot.set(player, [...(slot.get(player) ?? []), ...list.slice(0, MAX_ORDERS)].slice(0, MAX_ORDERS));
  }

  // Call on a steady clock, once per turn. Send the result to every player.
  close() {
    const slot = this.waiting.get(this.turn);
    this.waiting.delete(this.turn);
    const orders = this.players.map((player) => ({ player, list: slot?.get(player) ?? [] }));
    return { turn: this.turn++, orders };
  }
}

// On each player's machine. It runs only what the relay sent, in order.
export class Lockstep {
  turns = new Map();

  // To join late, pass a saved state and the turn that comes after it.
  constructor(state, runTurn, turn = 0) { Object.assign(this, { state, runTurn, turn }); }

  // Send this to the relay. Do not run it yourself.
  schedule(list) { return { turn: this.turn + DELAY, list }; }

  receive({ turn, orders }) { if (turn >= this.turn) this.turns.set(turn, orders); }

  // Runs one turn if it has arrived. Otherwise waits.
  advance() {
    const orders = this.turns.get(this.turn);
    if (!orders) return null;
    this.turns.delete(this.turn);
    this.runTurn(this.state, orders);
    return { turn: this.turn++, checksum: checksum(this.state) };
  }
}
```

- `runTurn(state, orders)` applies every player's orders in the order given, then moves the world by one turn. An order can be anything, even `null`, so it must check each one: is the shape right, does the unit exist, does this player own it? Ignore a bad one in the same way on every machine. Limit packet size at the relay.
- It needs **reliable, ordered** delivery both ways, with no packet handled twice. One lost turn stops that player for good. Use your library's reliable ordered channel. After a reconnect, do not resend orders the relay already has.
- Send checksums to the relay and compare them there.
- If two or three turns are waiting, run them quickly to catch up.

## Finding a desync

Out-of-sync bugs were the most stubborn problem on Age of Empires. Build the tools before you need them:

- Every match saves its seed, version and orders. That is also your replay file, and it is tiny.
- Run each replay twice in the build pipeline and compare checksums on every turn. Also run it on each platform you support.
- When checksums differ, dump both states for that turn and compare them field by field.
- In a live match, end it or resend the whole state. Say what happened. Do not let two different games go on.

## Other things to plan

- **Late join and reconnect:** send a full saved state, then every turn since. Test it early.
- **Bandwidth:** depends on orders, not units. Limit orders per turn anyway.
- **Pathfinding for crowds:** this becomes the CPU limit. Spread the work over turns by a fixed rule, not by time left.
- **Slow or missing player:** the match goes on without their orders. After a limit, hand over to a bot. A drop or a switch to a bot is itself an order that the relay adds to a turn, or machines disagree about when it happened.
- **Slow machine:** it falls behind. If it stays behind, slow the relay's clock for everyone, or drop it.
- **Rollback for RTS:** possible, because lockstep already gives you determinism, and it hides the order delay. You must re-run several turns inside one frame, so measure that first.
