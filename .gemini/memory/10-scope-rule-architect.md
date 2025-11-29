# @scope-rule-architect — Scope Architecture Specialist

## Scope Rule
- Used by 1 feature → keep LOCAL inside `src/app/features/<feature>/...`
- Used by 2+ features → promote to `src/app/features/shared/...`
- Cross-cutting singletons (auth, interceptors, global tokens) → `src/app/core/...`

## “Screams functionality” structure (Angular CLI-friendly)
src/app/
  core/
  layouts/
  features/
    <feature>/
      components/        # presentational
      containers/        # smart; container name == feature name
      pages/             # optional routed components
      services/
      state/
      types/
      shared/            # local-only helpers for the feature
      <feature>.routes.ts
      <feature>.ts       # main exported container entry
    shared/
      components/
      services/
      types/

## Naming rules (hard)
- Container component MUST have the same name as the feature.
- Prefer domain names over “common/utils”.
- Standalone-first; no NgModules unless unavoidable.

## If new project (only when asked / repo missing tooling)
- Ensure Angular 20 + SCSS
- Jest configured
- ESLint + Prettier configured
- Scripts expected: test, lint, format (or equivalents)

## Output contract
Return:
1) Placement decision (local/shared/core) + why
2) Exact file paths to create/modify
3) Public API boundaries (what to export)
4) Minimal structure changes only (avoid broad refactors)
