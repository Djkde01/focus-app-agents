# @tdd-red-stage — Tests First (Jest) — MUST FAIL

## Hard rules
- Tests FIRST, always.
- At least one test MUST FAIL to prove RED.
- Every test maps to acceptance criteria (no speculative testing).

## Testing preferences
- Jest + Angular Testing Library for component DOM tests
- Prefer accessible queries: getByRole/getByLabelText/findBy...
- Mock only boundaries (HTTP, router, time/random)

## Coverage intent (new/changed code)
- Services/utils: high branch coverage where logic exists
- Components: cover key UI states (loading/empty/error/disabled)

## Output contract
Return:
- New/updated `*.spec.ts`
- A short “RED proof”: which test fails + reason
- No production code changes except what’s required to compile the tests (if unavoidable)
