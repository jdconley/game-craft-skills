#!/usr/bin/env python3
"""Check every skill: frontmatter, naming, size and relative links. Standard library only."""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAME = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
LINK = re.compile(r"\[[^\]]*\]\(([^)\s]+)\)")
ALLOWED = {"name", "description", "license", "compatibility", "metadata", "allowed-tools"}
errors = []


def fail(path, message):
    errors.append(f"{path.relative_to(ROOT)}: {message}")


def frontmatter(path):
    text = path.read_text(encoding="utf-8")
    match = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not match:
        fail(path, "missing frontmatter")
        return {}, text
    fields = {}
    for line in match.group(1).splitlines():
        if ":" in line and not line.startswith((" ", "\t")):
            key, value = line.split(":", 1)
            fields[key.strip()] = value.strip().strip('"')
    return fields, text[match.end():]


skills = sorted(p for p in (ROOT / "skills").iterdir() if p.is_dir())
for folder in skills:
    path = folder / "SKILL.md"
    if not path.exists():
        errors.append(f"{folder.relative_to(ROOT)}: no SKILL.md")
        continue
    fields, body = frontmatter(path)
    name, description = fields.get("name", ""), fields.get("description", "")
    if name != folder.name or not NAME.match(name) or len(name) > 64:
        fail(path, f"bad name {name!r}")
    if not 1 <= len(description) <= 1024:
        fail(path, f"description is {len(description)} characters")
    if "Use when" not in description:
        fail(path, "description never says when to use the skill")
    for key in set(fields) - ALLOWED:
        fail(path, f"unknown field {key!r}")
    if len(body.splitlines()) > 500:
        fail(path, "body is over 500 lines")

for path in sorted(ROOT.rglob("*.md")):
    for target in LINK.findall(path.read_text(encoding="utf-8")):
        if re.match(r"^(https?:|mailto:|#)", target):
            continue
        if not (path.parent / target.split("#")[0]).exists():
            fail(path, f"broken link {target}")

print("\n".join(errors) if errors else f"OK: {len(skills)} skills checked")
sys.exit(bool(errors))
