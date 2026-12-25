---
name: playtesting
description: Plan and run playtests, instrument a game, and turn what players do into the next change. Use when checking whether a game is fun or clear, writing test scripts, adding gameplay analytics, interpreting feedback, or deciding what to fix next.
license: MIT
---

# Playtesting

Goal: learn what players actually do, then change one thing because of it.

An agent cannot feel fun. It can build the test, the logging and the replay, and read the results. Never report that a game is fun because the code works. Say what was checked and what still needs a person.

## Order of tests

1. **You.** Is the toy pleasant with no goals?
2. **Bots.** Does it run, end, and avoid broken states? See `game-balance`.
3. **Other makers.** Good for ideas, bad for clarity, because they know the conventions.
4. **New people, watched.** The most valuable test you can run.
5. **New people, alone.** Is everything they need in the game?
6. **Analytics.** Where do many people stop?

## Watching someone

- Say: "I'm testing the game, not you. I can't help while you play." Then be quiet.
- Write down stalls, wrong guesses, leaning in, laughing, sighing, looking away, rule-breaking. Note the time of each.
- When they ask for help, ask what they would do if you were not there. Record that before helping. ([Schreiber](https://gamedesignconcepts.wordpress.com/2009/08/13/level-14-playing-with-non-designers/))
- Do not ask "is it fun?". People are kind. Watch whether they start another round without being asked.
- For fast games, record the session and have them talk over the replay. Talking while playing changes how people play.

Questions worth asking afterwards:

- What were you trying to do?
- What did you think that thing was for?
- What was the best moment? The most annoying?
- How would you explain this game to a friend?

Avoid questions that name a feature the player has not mentioned.

## Fix fast

For onboarding and clarity, use the RITE approach: [change the build as soon as a problem and its fix are obvious, even after one person](https://en.wikipedia.org/wiki/RITE_Method), then test the new build on the next. For balance and taste, wait for a pattern.

Reading feedback:

- Players are reliable about where it hurts and unreliable about the cure.
- Separate the event ("died at the bridge four times") from the opinion ("the bridge is bad").
- Behaviour beats words. Strangers beat friends.
- Use each tester once for onboarding. After that they know too much.

## What to log

Keep it small, and collect no personal data you do not need.

| Event | Fields | Answers |
|---|---|---|
| `session_start` | build, platform, first time or not | Who is this? |
| `step_reached` | step name, ms since launch | Where do new players stop? |
| `round_end` | result, length, mode, seed | How long and how close? |
| `fail` | cause, place, attempt number | What stops people? |
| `choice` | option picked, options offered | Is anything dominant? |
| `quit` | screen, ms since last success | What made them leave? |

Also build a deterministic replay (seed plus inputs) if the simulation allows it. It turns any bug report or odd round into something you can rewatch.

Metrics show what happened, not why. Pair each surprising number with a watched session before changing the game. Children's data has extra legal limits, so check them first.

## Turn results into work

Write each finding like this:

```text
Saw:      4 of 5 people tapped the locked chest first
Means:    it reads as the goal
Change:   dim the chest until the key exists
Check:    next 3 people head for the key within 20 s
```

Rank by how many people were stopped, then by how early it happened. Fix the earliest blocker first, because everything after it is untested.

## Done when

- [ ] At least five new people have played the current build.
- [ ] Each change traces to something observed.
- [ ] You have checked that the change worked, with different people.
- [ ] Open questions are written down as open.

Related: `first-session`, `finding-the-fun`, and `game-publishing` once strangers ask to play again.
