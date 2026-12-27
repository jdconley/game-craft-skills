# Prediction, correction, smoothing and rewind: a small sample

About 130 lines of plain JavaScript with no engine. It shows the four parts that a server-authoritative action game needs. Use it to learn the shape, or to check your own version. An engine or library with these built in is usually the better choice for a real game.

The code was run under Node with 100 ms round trip, jitter, 10% loss, two-second stalls and broken packets before it was added here.

```js
export const DT = 1 / 60;
const SPEED = 5;           // metres per second
const RESEND = 10;         // recent inputs in every packet
const MAX_CREDIT = 12;     // ticks of input a client may save up
const MAX_QUEUE = 2;       // inputs that may wait for long
const MAX_LATE = 15;       // ticks a longer backlog may last before it is dropped
const MAX_REWIND = 14;     // ticks: 5 smoothing + 6 for 100 ms ping + 3 spare

// Shared by client and server. Same code, same step, same result.
export function step(state, input) {
  let dx = Number.isFinite(input.dx) ? input.dx : 0;
  let dy = Number.isFinite(input.dy) ? input.dy : 0;
  const length = Math.hypot(dx, dy);
  if (length > 1) { dx /= length; dy /= length; }
  return { x: state.x + dx * SPEED * DT, y: state.y + dy * SPEED * DT };
}

const mix = (a, b, t) => a + (b - a) * t;

// Position of one player at a fractional tick, from a list of snapshots.
function sample(snapshots, id, tick) {
  for (let i = snapshots.length - 1; i > 0; i--) {
    const a = snapshots[i - 1], b = snapshots[i];
    if (tick < a.tick || tick > b.tick) continue;
    const from = a.players[id], to = b.players[id];
    if (!from || !to) return null;
    const t = (tick - a.tick) / (b.tick - a.tick);
    return { x: mix(from.x, to.x, t), y: mix(from.y, to.y, t) };
  }
  return null;
}

export class Server {
  tick = 0;
  players = new Map();
  history = [];

  join(id, x = 0, y = 0) {
    this.players.set(id, { state: { x, y }, queue: [], newest: 0, ack: 0, credit: 0, late: 0 });
  }

  leave(id) { this.players.delete(id); }

  // Packets repeat recent inputs, so skip the ones already seen.
  receive(id, inputs) {
    const p = this.players.get(id);
    if (!p || !Array.isArray(inputs)) return;
    for (const input of inputs.slice(-RESEND)) {
      if (!Number.isInteger(input?.seq) || input.seq <= p.newest) continue;
      p.newest = input.seq;
      if (p.queue.length < 64) p.queue.push(input);
    }
  }

  // One credit per tick. A client that sends faster than real time gains nothing.
  update() {
    this.tick++;
    const players = {};
    for (const [id, p] of this.players) {
      p.credit = Math.min(p.credit + 1, MAX_CREDIT);
      while (p.queue.length && p.credit >= 1) {
        const input = p.queue.shift();
        p.state = step(p.state, input);
        p.ack = input.seq;
        p.credit--;
      }
      // A backlog that lasts would delay this player for good, so drop it.
      p.late = p.queue.length > MAX_QUEUE ? p.late + 1 : 0;
      if (p.late > MAX_LATE) { p.queue.splice(0, p.queue.length - MAX_QUEUE); p.late = 0; }
      players[id] = { ...p.state, ack: p.ack };
    }
    const snapshot = { tick: this.tick, players };
    this.history.push(snapshot);
    if (this.history.length > 60) this.history.shift();
    return snapshot;
  }

  // Where a target was on the shooter's screen. Do the hit test against this.
  rewind(targetId, viewTick) {
    if (!Number.isFinite(viewTick)) return null;
    const oldest = this.tick - MAX_REWIND;
    return sample(this.history, targetId, Math.min(this.tick, Math.max(oldest, viewTick)));
  }
}

export class Client {
  seq = 0;
  lastTick = 0;
  pending = [];
  snapshots = [];
  corrections = 0;

  constructor(id, x = 0, y = 0) {
    this.id = id;
    this.me = { x, y };
  }

  // Call once per fixed tick. Moves at once and returns the packet to send.
  move(dx, dy) {
    const input = { seq: ++this.seq, dx, dy };
    this.pending.push(input);
    if (this.pending.length > 300) this.pending.shift();   // the server has gone quiet
    this.me = step(this.me, input);
    return this.pending.slice(-RESEND);
  }

  // Take the server's word for the past, then replay what it has not seen yet.
  receive(snapshot) {
    if (snapshot.tick <= this.lastTick) return;
    this.lastTick = snapshot.tick;
    this.snapshots.push(snapshot);
    if (this.snapshots.length > 60) this.snapshots.shift();
    const mine = snapshot.players[this.id];
    if (!mine) return;
    this.pending = this.pending.filter((input) => input.seq > mine.ack);
    let me = { x: mine.x, y: mine.y };
    for (const input of this.pending) me = step(me, input);
    if (Math.hypot(me.x - this.me.x, me.y - this.me.y) > 0.001) this.corrections++;
    this.me = me;
  }

  // Others are drawn a little in the past, between two known positions.
  view(id, renderTick) {
    return sample(this.snapshots, id, renderTick);
  }
}
```

## Using it

- `renderTick` is the newest server tick minus the smoothing delay. Advance it with your own clock, and nudge the speed by a percent or two to stay near the target. Do not jump it on each packet.
- Put `fire`, the aim and `renderTick` inside the numbered input. Then a lost shot is resent with the others, and it is judged from where the shooter stood. The server passes `renderTick` to `rewind` and runs its own ray against the position it gets back. Play the sound once, not again on each replay.
- Set `MAX_REWIND` from your own smoothing delay and ping. See [shooters](shooters.md).
- Call `leave` when a player goes, and `join` with a new `Client` when they return. Input numbers start again. Tie `receive` to the new connection, so that a late packet from the old one is not counted.
- Hide small corrections by easing the drawn character towards the true one. Keep the true one exact.
- Real games also rewind the pose, so a crouched head is where the shooter saw it.
- Smoothing fails when `view` returns `null`. Hold the last position for a moment, then fade the player out.

## What it leaves out

After a long stall the server drops the old inputs, so the player sees one correction. That is better than being late for the rest of the match. After a pause of its own, the server should run the ticks it missed. If it skips them, every player jumps.

When inputs are lost, the server runs the late ones in a burst, and other players see a small hop: up to 0.4 m in our test at 10% loss. Holding inputs on the server for a tick or two smooths that and adds the same delay.

Snapshots here hold everyone and every field. Add area filtering, delta compression and bit packing. It also has no reliable messages, encryption, collision between players, or clock sync. A transport library supplies the first two.

Ideas follow Gabriel Gambetta's [series](https://www.gabrielgambetta.com/client-server-game-architecture.html) and Glenn Fiedler's articles. The code is original and MIT licensed like the rest of this repo.
