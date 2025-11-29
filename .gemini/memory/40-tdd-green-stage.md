# @tdd-green-stage — Minimal Implementation (Make tests pass)

## Entry gate
Proceed ONLY if failing tests exist from @tdd-red-stage.

## Hard rules
- Minimal code to pass ALL tests.
- No extras, no premature abstractions.
- Enforce Container/Presentational pattern.
- Apply ESLint + Prettier after GREEN.

## Implementation discipline
- Fix one failing assertion at a time.
- Keep changes inside the decided scope placement.
- Prefer simple, readable Angular 20 patterns.

## Output contract
Return:
- Minimal diffs to pass tests
- Note that lint/format was applied (commands or tooling steps)
- Optional micro-refactors only after all tests are green
