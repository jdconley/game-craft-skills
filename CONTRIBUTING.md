# Contributing

Corrections from people who ship games are the most useful thing you can send.

## Rules

1. **Write in your own words.** Do not paste from books, talks or articles, and do not closely follow one source's structure. Do not upload book files or extracts.
2. **Read what you cite.** Link the author's or publisher's own page. Add it to [docs/sources.md](docs/sources.md) and say how much of it you read.
3. **Label numbers.** A number from a source gets a link. Anything else is a default, and the text should make that clear.
4. **Say when evidence is thin.** One study, one game or one person's rule should be described that way.
5. **Keep it usable.** An agent should be able to act on every line. Prefer steps, tables and checks to theory.
6. **Test code** before adding it.

## Skill format

- One folder per skill in `skills/`, with a `SKILL.md` whose `name` matches the folder.
- The description says what it does, then "Use when" with the situations that should trigger it.
- Keep `SKILL.md` under 200 lines where you can. Move long material to `references/` inside the skill.
- Sections: goal, process, rules, "If this happens, suspect this", "Done when", related skills.

Check your work:

```bash
python3 scripts/check_skills.py
```
