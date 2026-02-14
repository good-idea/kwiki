# Contributing to Journal CLI

## `CONTEXT.md` documentation

The codebase contains `CONTEXT.md` files that document guidelines such as architectural constraints pertaining to files within its directory and any subdirectories. Be sure to read these before making changes or researching the codebase.

### Purpose

- To act as in-place documentation for humans and AI agents
- To guide decisions about where to implement new code
- To provide general constraints and simple examples (not READMEs)

### Format

Each file should start with:

```
# Context for <location>
```

Where `<location>` is the path within `src`, e.g., `# Context for /views`.

### When Working with Code

When creating or modifying files, read all `CONTEXT.md` files in parent directories up to `src/`. Follow their guidelines for the code you're working on.

### When to Create or Update

- Create new `CONTEXT.md` files as app complexity grows
- Update existing files to stay current
- Only create them when the purpose of modules in a directory is not obvious
- Keep content concise and focused on general concerns

## Development Commands

Run these commands to validate your changes:

| Command           | Purpose                      |
| ----------------- | ---------------------------- |
| `pnpm lint`       | Run ESLint                   |
| `pnpm lint:fix`   | Run ESLint with auto-fix     |
| `pnpm format`     | Check Prettier formatting    |
| `pnpm format:fix` | Fix Prettier formatting      |
| `pnpm type-check` | Run TypeScript type checking |
| `pnpm test`       | Run tests                    |

For a full validation pass, run: `pnpm lint && pnpm format && pnpm type-check && pnpm test`

## Functional Programming Principles

This project enforces functional programming patterns via ESLint. Follow these principles when contributing:

### Immutability

- **No `let` declarations** - Use `const` exclusively
- **No data mutation** - Never modify objects or arrays in place; create new copies instead
- **No parameter reassignment** - Treat function parameters as read-only

### Functions Over Statements

- **No loops** - Use `map`, `filter`, `reduce`, and other array methods
- **Arrow functions preferred** - Use `const fn = () => {}` instead of `function fn() {}`
- **Expression style** - Prefer expressions over statements where possible
- **Tacit/point-free style** - When practical, prefer point-free function composition

### Avoid OOP Patterns

- **No classes** - Use factory functions and closures instead
- **No `this`** - Avoid `this` expressions; pass dependencies explicitly

### Error Handling

- **Prefer Result types over throw** - When possible, return error states instead of throwing exceptions

### TypeScript Strictness

- **No `any`** - Use proper types or `unknown` with type guards
- **Use `type` over `interface`** - Consistent type definitions
- **Type imports** - Use `import { type Foo }` syntax
- **Generic array syntax** - Use `Array<T>` instead of `T[]`
- **Nullish coalescing** - Use `??` instead of `||` for defaults
- **Optional chaining** - Use `?.` for safe property access

### Import Organization

- **No default exports** - Use named exports exclusively
- **Ordered imports** - Group by: builtin, external, internal, parent, sibling, index
- **Alphabetized** - Within each group, sort alphabetically

## Commit Message Format

This project uses [Conventional Commits](https://www.conventionalcommits.org/) with commitlint enforcement.

### Format

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

### Allowed Types

| Type       | Description                                   |
| ---------- | --------------------------------------------- |
| `journal`  | Journal-specific changes                      |
| `agent`    | OpenCode agent changes                        |
| `feat`     | New feature                                   |
| `fix`      | Bug fix                                       |
| `docs`     | Documentation only                            |
| `style`    | Formatting, no code change                    |
| `refactor` | Code change that neither fixes a bug nor adds |
| `perf`     | Performance improvement                       |
| `test`     | Adding or updating tests                      |
| `build`    | Build system or external dependencies         |
| `ci`       | CI configuration                              |
| `chore`    | Other changes that don't modify src or test   |
| `revert`   | Reverts a previous commit                     |

### Rules

- **Type**: Required, lowercase, from allowed list above
- **Scope**: Optional, lowercase
- **Subject**: Required, lowercase, no period at end, max 100 chars total header
- **Body**: Optional, blank line before, max 100 chars per line
- **Footer**: Optional, blank line before, max 100 chars per line

### Examples

```bash
# Feature
feat(cli): add project archive command

# Bug fix
fix(store): handle missing client directory gracefully

# Documentation
docs: update architecture diagram

# With body
refactor(handlers): extract validation into separate module

Move validation logic to dedicated module for reuse
across client and project handlers.
```
