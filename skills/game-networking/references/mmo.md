# MMOs and persistent worlds

Read this part first.

- A real-time MMO is the most expensive kind of game to run and to fill. You need content, live operations, support, moderation and a crowd at every hour.
- "Thousands of players in one fast action fight" is still a research topic. "Thousands of players in one world" is a solved one. They differ because the cost comes from who can see whom.
- The realistic path is a small world that is already good with 20 people and that can grow.

## What shipped games do

| Game | Approach | Source |
|---|---|---|
| New World | Each world held 2,500 players, about 7,000 AI entities and hundreds of thousands of objects at 30 updates a second. Four entry servers in front of seven simulation servers. The map is a grid, and each server runs two squares that are not neighbours | [AWS](https://aws.amazon.com/blogs/gametech/the-unique-architecture-behind-amazon-games-seamless-mmo-new-world) |
| Albion Online | The simulation is separate from the engine. Began as one world for everyone, then added a server in Asia and one in Europe to cut latency | [Unity](https://unity.com/blog/albion-online-cross-platform-pvp-mmo-architecture), [80 Level](https://80.lv/articles/how-albion-online-devs-built-a-sandbox-mmorpg-across-an-entire-decade) |
| EVE Online | When a battle overloads the server, game time slows for everyone there instead of breaking | [CCP, the original proposal](https://www.eveonline.com/news/view/introducing-time-dilation-tidi) |
| Fortnite, for scale | 100 players and about 50,000 networked objects on one server | [Epic](https://dev.epicgames.com/documentation/en-us/unreal-engine/replication-graph-in-unreal-engine) |

The first is written by the company that sells the servers.

## Split the world

| Way | Good | Bad |
|---|---|---|
| **Zones with a gate** | Simple. Each zone is one process | Loading, and crowds still gather in one zone |
| **Copies of a zone** | Handles crowds easily | Friends land in different copies. Provide "join my friend" |
| **Seamless grid** | One continuous world | Hard. Handing over players, and fights across a border, are where the bugs live |
| **Whole-world shards** | Easy to add capacity | Splits the community. Merging later hurts |

Default: zones with gates, plus copies for towns. Move to a seamless grid only if walking across the world is the promise of the game.

## Interest management

This decides whether the game works. For each player, the server picks what to send:

1. Put things in a grid. Look only at nearby squares.
2. Remove what they must not know: stealth, inventories, other groups' loot.
3. Rank the rest: your target, your group, whoever is attacking you, then by distance.
4. Fill a fixed number of bytes from the top. What does not fit gains rank for next time.
5. Send far things less often. When a thing stops, keep sending it until the client confirms the final state, then stop. Otherwise one lost packet leaves it in the wrong place.
6. Tell the client reliably when something leaves its view, or a ghost stays behind.

```js
export class Grid {
  constructor(size) { this.size = size; this.cells = new Map(); this.where = new Map(); }
  key(x, y) { return `${Math.floor(x / this.size)},${Math.floor(y / this.size)}`; }

  put(id, x, y) {
    const key = this.key(x, y), old = this.where.get(id);
    if (old === key) return;
    this.remove(id);
    if (!this.cells.has(key)) this.cells.set(key, new Set());
    this.cells.get(key).add(id);
    this.where.set(id, key);
  }

  remove(id) {
    const key = this.where.get(id), cell = this.cells.get(key);
    if (!cell) return;
    cell.delete(id);
    if (!cell.size) this.cells.delete(key);
    this.where.delete(id);
  }

  near(x, y, radius) {               // whole squares, so check distance after
    const found = [], at = (n) => Math.floor(n / this.size);
    for (let i = at(x - radius); i <= at(x + radius); i++)
      for (let j = at(y - radius); j <= at(y + radius); j++)
        for (const id of this.cells.get(`${i},${j}`) ?? []) found.push(id);
    return found;
  }
}

// Keep one `waiting` map per viewer. Items: { id, priority, bytes }.
export function pickUpdates(items, waiting, budget) {
  const present = new Set(items.map((item) => item.id));
  for (const id of waiting.keys()) if (!present.has(id)) waiting.delete(id);
  for (const { id, priority } of items) waiting.set(id, (waiting.get(id) ?? 0) + priority);
  const sorted = [...items].sort((a, b) => waiting.get(b.id) - waiting.get(a.id));
  const chosen = [];
  for (const item of sorted) {
    if (item.bytes > budget) continue;
    budget -= item.bytes;
    waiting.set(item.id, 0);
    chosen.push(item);
  }
  return chosen;
}
```

The second function is Fiedler's [priority accumulator](https://gafferongames.com/post/state_synchronization/). Both were tested under Node. The byte limit holds, and nothing in view waits forever as long as every priority is above zero and every item fits the budget by itself. Call `near` only with positions the server has checked. A huge number makes it loop for ever.

Use a slightly larger distance for removing things than for adding them, or they flicker at the edge.

## Crowds

Everyone will gather in one place. Decide what happens before they do:

- Design: spread goals out, limit group size, avoid one best spot.
- Capacity: a cap and a queue, or another copy of the zone.
- Detail: nearest 30 in full, the rest as simple figures at a low rate (defaults).
- Last resort: slow time, as EVE does. It keeps the rules fair.

Do not slow combat in secret. Tell players what is happening.

## Saving

- Keep live state in memory. Write position, health and the like in the background.
- **Never save items or money that way.** An old background save can overwrite a finished trade. Change them only through a transaction.
- **Trades, purchases and loot are single transactions.** Both sides change or neither does. Give each a unique id so that a retry cannot run twice. Duplicated items ruin economies.
- Only one server owns a character at any time. Use a lease that expires, so a crash does not lock them out. Number each lease, and have the database refuse writes with an older number. A server that froze and woke up may still think it is the owner.
- On handover: freeze, save, transfer ownership, resume. Test by killing each server halfway through.
- Keep an append-only log of every item and currency change. You will need it to undo exploits.
- Practise restoring a backup.

## Services

Split only what must be separate: login, world and zone servers, chat, groups and guilds, trading, and logs. Start with one zone process, one database and one small service for the rest.

## Stages

Do not start one until the one before it passes.

| Stage | Pass when |
|---|---|
| 1. One room | 2 to 10 people have fun at 100 ms |
| 2. One zone | 200 bots, tick inside budget, bandwidth inside budget |
| 3. It persists | Kill the server at any moment. Nothing of value is lost or doubled. Position may go back a few seconds |
| 4. Two zones | Cross 10,000 times with bots. No loss, no duplicates |
| 5. A crowd | Twice the cap in one spot. It degrades as designed |
| 6. Real people | A scheduled weekend with everyone online together |
| 7. Live | Alerts, moderation, support, backups, and a budget for a year |

Bring testers in at set times. A world for 200 feels dead with six.

## Which stack

See [stack](stack.md). In short, for a small team:

- **SpacetimeDB** (being renamed Spacetime) runs game logic inside the database and sends changes to clients. It suits building, trading and survival more than twitch shooting. Its maker's own MMO, BitCraft Online, [runs on it](https://spacetimedb.com/docs/intro/misconceptions/). It is young and one company controls it.
- **Your own server** in Rust, Go, C# or C++ with a simple client protocol gives full control. This is what most of the architecture above assumes.
- **Unreal** dedicated servers fit zones of up to about 100 players (default, see Fortnite above). Epic does not document a ready way to join many servers into one seamless world, as far as we found.
- **Photon, Unity and Colyseus** suit rooms and zones. You build the world around them.

## Research edge

Glenn Fiedler has worked through [a million-player shooter](https://mas-bandwidth.com/creating-a-first-person-shooter-that-scales-to-millions-of-players/) on paper with test code. Simulating the players was affordable. Sending each player the state of thousands of others was the limit. Plan around that limit.
