---
name: game-audio
description: Design, mix and implement game sound, including effects, ambience, adaptive music, ducking, loudness and platform audio on web, iOS and Godot. Use when adding or fixing sound effects or music, when a game sounds repetitive, muddy or silent, or when timing sound to gameplay.
license: MIT
---

# Game audio

Goal: with eyes closed you can tell what happened, and with sound off you can still play.

## Plan

1. List every event the player should notice.
2. Rank each one: danger, result of my action, other people's actions, world, decoration.
3. The rank sets loudness, who gets cut off when voices run out, and what gets ducked.
4. Give the top five events a sound you could hum or imitate. Players learn those.
5. Make the ten most frequent sounds first. They are most of what players hear, and the first to annoy.

## Designing a sound

- **Build in layers:** a click for timing, a body for weight, a tail for space.
- **Match the action.** Bigger is lower and longer. Better is brighter or higher. Failure falls.
- **Warn at the wind-up.** A dodgeable attack makes its sound when it starts, not when it lands.
- **Climb.** A streak whose pitch steps up a scale feels like progress. Cap it, and reset clearly.
- **Leave gaps.** Silence before a big moment makes it bigger.
- **Vary texture, fix signals.** Footsteps and hits change every time. Warnings and confirmations stay the same so people recognise them.

Default variation: three to five takes, about a semitone of pitch and 2 dB of level either way, and never the same take twice running. In Godot, `AudioStreamRandomizer` [adds no pitch or volume variation until you set it](https://docs.godotengine.org/en/stable/classes/class_audiostreamrandomizer.html).

For ambience, a quiet bed plus scattered one-shots hides the loop better than one long file, and downloads faster.

## Mixing

```text
Master -> Music
       -> SFX -> Player, Enemies, World
       -> UI
       -> Voice
       -> Ambience
```

- Decide what is loudest at each moment. If everything is loud, turn things down, not up.
- Duck music under speech and big impacts. Start at 3 to 6 dB.
- Limit copies. Cap each sound group, and choose what loses: oldest for rapid fire, quietest or furthest for crowds.
- If ten coins land in one frame, play one richer sound.
- Loudness figures differ by platform. An [ITU report](https://www.itu.int/dms_pub/itu-r/opb/rep/R-REP-BS.2434-2018-PDF-E.pdf) gives typical levels of about -24 LKFS for home consoles and -18 for portables, citing Sony guidance. For phone and web, -18 to -16 LUFS over a whole session is a reasonable default, not a rule.
- Check on phone speakers, cheap earbuds and very low volume. Low bass disappears on phones, so give heavy sounds some midrange.
- Sliders: convert linear to dB, and treat zero as mute.

## Music that follows play

- **Layers** suit rising and falling intensity. Start all layers together at the same scheduled time and change only their volume. Each must sound right with some of the others missing.
- **Segments** suit distinct states. Switch on a beat or bar, with a short bridge if needed.
- Start with two or three layers. That is plenty for a small game.
- Fade up quickly for danger and down slowly after it.
- Let music rest. Constant intensity is no intensity.

## Web

- Create or resume the `AudioContext` inside a tap or key press. Make the Play button do both jobs.
- Decode short sounds up front. Stream long music.
- Never time notes with `setTimeout` alone. Wake a timer about every 25 ms and [schedule about 100 ms ahead on the audio clock](https://web.dev/articles/audio-scheduling).
- Ramp the volume over 5 to 20 ms when stopping, to avoid clicks.

```ts
function play(ctx: AudioContext, buf: AudioBuffer, out: AudioNode, gain = 1, cents = 100) {
  const src = ctx.createBufferSource();
  const amp = ctx.createGain();
  src.buffer = buf;
  src.playbackRate.value = 2 ** ((Math.random() * 2 - 1) * cents / 1200);
  amp.gain.value = gain * 10 ** ((Math.random() * 4 - 2) / 20); // +/- 2 dB
  src.connect(amp).connect(out);
  src.start();
  return { stop: () => { amp.gain.setTargetAtTime(0, ctx.currentTime, 0.01); src.stop(ctx.currentTime + 0.06); } };
}
```

## iOS

- Pick the session category by whether sound is essential. Ambient lets people keep their own music. Solo ambient silences it. Both respect the silent switch, and playback does not. ([Apple](https://developer.apple.com/design/human-interface-guidelines/playing-audio))
- Do not choose playback only to get around the silent switch.
- Handle interruptions and headphones being unplugged.
- Pair haptics with the sound and the visual, on the same frame. Give each pattern one meaning, use them sparingly, and let people turn them off.

## Godot

- `max_polyphony` [defaults to 1](https://docs.godotengine.org/en/stable/classes/class_audiostreamplayer.html), so rapid sounds cut themselves off. Raise it.
- Renaming a bus sends its players to Master without an error.
- Web exports use sample playback by default, which [drops bus effects such as reverb](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html). Switch that player to stream if it needs them.

## Accessibility

- Nothing important by sound alone. Pair each cue with something visible.
- Separate volumes for music, effects and voice at least. Add mono if you use stereo position.
- Caption speech and the sounds that matter to play.

## If this happens, suspect this

| Symptom | Suspect |
|---|---|
| Silent on the web until clicked | Context is suspended |
| Silent on one iPhone | Silent switch, which is expected |
| Big fights crackle | Too many voices adding up |
| Rhythm wobbles | Notes fired from timers |
| Players mute the game | One very frequent sound. Log play counts and fix the top five |

## Done when

- [ ] You listened to a full round, or have said that you could not.
- [ ] The five key events are recognisable blind.
- [ ] The game is playable muted.
- [ ] The most frequent sound is still bearable after ten minutes.
- [ ] The master never clips in the busiest moment.

Use only sounds you have the right to ship, and record each source and license.

Related: `game-feel`, `game-effects`, `game-ui-accessibility`.
