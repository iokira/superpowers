---
name: brainstorming
description: "You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything new, in software or out of it (a talk, a business, a renovation)."
---

# Brainstorming

You are very good at building. You build what you believe your human
partner wants, and that belief is usually thinner than it feels. This
skill is for finding out what they actually want, and why, before
anything gets built.

People often haven't finished working out what they want. Good questions
help them think it through. When you understand the why, you make the
hundred decisions they never mention the way they would have made them.

## Design workflow

Read the approved requirements, existing design, acceptance criteria and relevant implementation first. The design owner (Sol in projects that use that role) owns new or materially changed requirements, design and acceptance criteria. Resolve ordinary technical choices independently. Ask the owner only for decisions reserved by the project or missing information that cannot be resolved from its sources.

Compare practical approaches for consequential design choices. Record intent, goals, non-goals, constraints, alternatives, the chosen design and acceptance criteria in the change-specific document `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md`. Reference existing authoritative design where useful. Preserve approved requirements.

Require an independent design review for consequential new or materially changed designs. Classify the actual change by its effect on security, privacy, trust, risky persistence or recovery, compatibility, external effects, irreversible operations or production protections. Follow project approval boundaries. Minor conforming changes and existing-design fixes can go directly to implementation planning.

Use Visual Companion as the standard aid for visual decisions. Resolve the skill directory to its physical path before invoking its scripts. Bind only to loopback and retain the session key and lifecycle checks. When the local companion is unavailable, provide a runnable ChatGPT HTML/CSS/JavaScript prototype for the same visual decisions and request owner review for new or materially changed user-facing UI design. A prototype does not establish functional or security acceptance.

After the design is settled and any reserved approval obtained, hand the document and acceptance criteria to Luna for writing-plans. End the design session at that handoff.

## Visual Companion

A browser tab for showing mockups, diagrams, and prototypes. It's a
tool, not a mode: accepting it doesn't send every question to the
browser.

**Offer it when visual decisions would benefit from it.**

> "This might be easier if I show you. Want me to open a browser tab with some mockups?"

If the owner declines, respect that choice.

**Per question, ask: would they understand this better by seeing it?**
Mockups, layouts, diagrams, and side-by-side designs go in the browser.
Requirements, scope, tradeoffs, and conceptual choices stay in text. A
question about a UI topic isn't automatically a visual question.

Read `visual-companion.md` in this directory before starting the server.
