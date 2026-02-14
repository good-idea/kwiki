# Context for `/utils`

Modules in this directory should:

- be simple, functional utilities
- be isolated from app code and logic
- have unit tests
- be organized by context or concern.
  - group utilities in comment headings
  - as modules grow to be around 200 lines of code, consider refactoring groups of utilities into separate modules, for instance:
    - `src/utils/arrays.ts` - utilities for working with arrays
    - `src/utils/logging.ts` - logging utilities
    - these modules should then be re-exported from `src/utils/index.ts`, i.e. `export * from './arrays`
