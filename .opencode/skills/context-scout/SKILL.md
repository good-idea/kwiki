---
name: context-scout
description: Find and read CONTEXT.md files relevant to a path or set of paths
---

# Context Scout

Find and read `CONTEXT.md` files that apply to the paths you're working with.

## Instructions

1. For each path provided, identify the directory hierarchy up to the project root
2. Search for `CONTEXT.md` files in:
   - The target directory itself
   - Each parent directory up to the project root
3. Deduplicate if multiple paths share parent directories
4. Read and return the contents of all found `CONTEXT.md` files
5. Note which paths each `CONTEXT.md` applies to

## Output Format

```
## CONTEXT.md Files Found

### <path/to/CONTEXT.md>
Applies to: <list of input paths this covers>

<file contents>

### <another/CONTEXT.md>
...
```

If no `CONTEXT.md` files are found, report that clearly.

## Reference

See [`CONTRIBUTING.md`](../../CONTRIBUTING.md) for the `CONTEXT.md` documentation pattern.
