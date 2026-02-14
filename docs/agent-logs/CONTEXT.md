# Context for `./docs/agent-logs`

Brief "journal entries" of tasks completed in LLM sessions. These can probably be ignored in active development, the goal is to provide a learning resource for others and for future reflection.

## Creating entries

- Copy the template and follow the instructions inside. When you are done, remove the instruction comments.
- **Brevity & focus**:
  - Keep it brief, aim to keep under 700 words.
  - This does not need to be a detailed report. If the reader wants more context, they can check the git history.
  - It is OK if the log is very light and sparse. One sentence is enough.
- In the yaml frontmatter, provide a git commit hash range that covers the work done.
  - This is not a hard requirement. Not all sessions will include changes and commits.

### Filename Pattern

```
YYYY-MM-DD-NNN-short-description.md
```

- `YYYY-MM-DD` - Entry date
- `NNN` - Three-digit sequence number for that day (001, 002, etc.)
- `short-description` - Brief kebab-case description

Example: `2026-01-06-001-client-meeting.md`
