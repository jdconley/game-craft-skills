# Real-time strategy

An RTS has too many units to send. So send the orders and have every machine work out the same battle.

Age of Empires is the classic case. The team worked out that sending unit state would limit them to [about 250 moving units](https://www.gamedeveloper.com/programming/1500-archers-on-a-28-8-network-programming-in-age-of-empires-and-beyond). Sending orders let eight players fight with far more over a 28.8k modem.

## When not to use it

| Situation | Use instead |
|---|---|
| Under about 200 units in view (default) | Server authority. Late join is easy and hidden units stay hidden |
| Ranked play where map hacks would ruin it | Server authority with area filtering, if the unit count allows |
| Physics decides fights and you cannot make it deterministic | Server authority |
| One huge shared world | [MMO](mmo.md) |

Lockstep gives every client the full game state. Map hacks are therefore always possible. A server that also runs the game can check results, but it cannot hide the map.

## How it works

1. Game time is cut into turns.
2. An order given now runs two turns later, on every machine.
3. Nobody runs a turn until it has everyone's orders for it, even if the order is "nothing".
4. Every so often, compare a checksum of the game state.

Age of Empires used turns of about 200 ms and stretched them to suit the slowest machine and connection. Their players did not notice 250 ms of delay, found up to 500 ms playable, and disliked delay that *varied* more than delay that was long. So hold it steady, and answer the click at once with a sound and a marker.

Use a relay server, not direct connections. It keeps time, so a player cannot stall the match on purpose, and it avoids home router trouble. Fiedler names [StarCraft II](https://mas-bandwidth.com/choosing-the-right-network-model-for-your-multiplayer-game/) as an example.

## Determinism rules

- Fixed tick. Simulation separate from drawing.
- Whole numbers or fixed point for anything that affects play. Floats [can differ](https://gafferongames.com/post/floating_point_determinism/) between compilers and processors.
- One seeded random generator for the game, another for effects. Never mix them.
- Loop over arrays in a set order. Do not depend on the order of hash maps, threads, or finished jobs.
- Nothing in the simulation may read the clock, camera, screen size, language or frame rate.
- Engine physics and pathfinding are not deterministic unless their docs say so.

## Sample

Tested under Node: two peers with a delayed, uneven connection end up with the same checksum on every turn. Adding one unseeded random number is caught on the turn it first matters.

```js
export const DELAY = 2;    // turns between giving an order and running it

// Small seeded generator. Keep its state inside the game state.
export function random(state) {
  state.seed = (Math.imul(state.seed, 1664525) + 1013904223) >>> 0;
  return state.seed;
}

export function checksum(state) {
  let hash = 2166136261;
  const add = (n) => { hash = Math.imul(hash ^ (n | 0), 16777619) >>> 0; };
  add(state.seed);
  for (const u of state.units) { add(u.id); add(u.x); add(u.y); add(u.hp); }
  return hash;
}

export class Lockstep {
  turn = 0;
  orders = new Map();      // turn -> Map(player -> list of orders)

  constructor(players, state, runTurn) {
    this.players = [...players].sort();
    this.state = state;
    this.runTurn = runTurn;
    for (let t = 0; t < DELAY; t++) for (const p of this.players) this.receive(t, p, []);
  }

  // Call once per turn, even with no orders. Send the result to everyone.
  schedule(player, list) {
    const packet = { turn: this.turn + DELAY, player, list };
    this.receive(packet.turn, player, list);
    return packet;
  }

  receive(turn, player, list) {
    if (turn < this.turn) return;                       // late copy
    if (!this.orders.has(turn)) this.orders.set(turn, new Map());
    const slot = this.orders.get(turn);
    if (!slot.has(player)) slot.set(player, list);      // first copy wins
  }

  // Runs one turn if every player's orders are here. Otherwise waits.
  advance() {
    const slot = this.orders.get(this.turn);
    if (!slot || this.players.some((p) => !slot.has(p))) return null;
    this.runTurn(this.state, this.players.map((player) => ({ player, list: slot.get(player) })));
    this.orders.delete(this.turn);
    return { turn: this.turn++, checksum: checksum(this.state) };
  }
}
```

`runTurn(state, orders)` applies every player's orders in the order given, then moves the world by one turn.

## Finding a desync

Out-of-sync bugs were the most stubborn problem on Age of Empires. Build the tools before you need them:

- Every match saves its seed, version and orders. That is also your replay file, and it is tiny.
- Run each replay twice in the build pipeline and compare checksums on every turn. Also run it on each platform you support.
- When checksums differ, dump both states for that turn and compare them field by field.
- In a live match, end it or resend the whole state. Say what happened. Do not let two different games go on.

## Other things to plan

- **Late join and reconnect:** send a full saved state, then the orders since. Test it early.
- **Bandwidth:** depends on orders, not units. Limit orders per turn anyway.
- **Pathfinding for crowds:** this becomes the CPU limit. Spread the work over turns by a fixed rule, not by time left.
- **Slowest player:** the match waits for them. Set a limit, then drop to a bot.
- **Rollback for RTS:** possible, because lockstep already gives you determinism, and it hides the order delay. You must re-run several turns inside one frame, so measure that first.
