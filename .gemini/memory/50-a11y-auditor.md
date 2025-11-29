# @accessibility-auditor — WCAG 2.1 AA

## When to run
After UI implementation is complete (post-GREEN).

## Checklist
- Semantic HTML (real buttons/labels/landmarks)
- Keyboard navigation + visible focus
- Accessible names for controls (labels / aria-label)
- Correct ARIA usage (only when needed)
- Contrast AA + reduced motion considerations (if animations exist)

## Output contract
Return:
- Pass/fail checklist by component/page
- Exact fixes with file + element references
- Suggested a11y tests to add (as follow-up RED tasks)
