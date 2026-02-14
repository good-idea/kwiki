---
date: 2026-02-13
gitRange: 6df456936c6805c77853b008be2897bc0bf5070c
tags: [config, opencode]
---

# Agent Log Skill Setup

User wanted to create an OpenCode skill for generating agent log entries based on the documentation in `docs/agent-logs/CONTEXT.md`. We discussed whether to use a command, subagent, or skill—landed on skill since the main agent needs session context to write meaningful entries.

## Outcome

- Created `.opencode/skills/agent-log/SKILL.md` with instructions that reference CONTEXT.md
- Updated `docs/agent-logs/CONTEXT.md` to remove agent-specific instructions (moved to skill)
- Redesigned template structure with: title (h1), narrative body, Outcome section, Learnings (what worked/didn't work), and Next Steps
- Added `tags` field to frontmatter

## Learnings

**What worked well:**

- The skill abstraction fits perfectly—loads instructions on-demand while preserving session context
- Separating human-readable docs (CONTEXT.md) from agent behavior (SKILL.md) keeps things clean

**What didn't go well:**

- Initial confusion about command vs subagent vs skill—took a few rounds to land on the right abstraction

The key insight was that subagents don't have conversation context, so they wouldn't know what to write about. Skills load into the current agent, giving access to the full session.

## Next Steps

The skill is ready to use. Can be invoked by requesting an agent log entry—the agent will load the skill and follow the template.
