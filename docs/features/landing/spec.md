# Landing Page Spec

As a visitor I want to see a landing page with a hero section, feature highlights, and a demo section so that I can understand the app's value and choose to use it.

## Acceptance Criteria
- [ ] **Header**: Displays "Focus App" logo, navigation links (Features, About), and a "Launch App" CTA button.
- [ ] **Hero Section**: Displays main headline "Find Your Flow...", subtext, and "Get Started for Free" CTA button. Shows an image/mockup of the app.
- [ ] **Features Section**: Displays two main feature cards:
    - "Proven Focus Timers" (with icon)
    - "Calming Ambient Sounds" (with icon)
- [ ] **Demo Section ("See It in Action")**:
    - Left card: "Pomodoro Timer" showing "25:00".
    - Right card: "Ambient Sounds" list (Sea, Rain, Cafe) with play icons.
- [ ] **Footer**: Displays copyright 2024, Terms, Privacy, Contact links.
- [ ] **Responsiveness**: Layout adapts reasonably to mobile (stacking) vs desktop.

## Validations
- Buttons should have accessible names.
- Images should have alt text (even if empty for decorative).

## Tech Notes
- **Scope placement**: `src/app/features/landing` (Local feature).
- **Routing**: This will be the default route (`path: ''`).
- **State**: Mostly static. No complex state management required yet.
- **API contracts**: None.
- **Test strategy**: DOM tests (Angular Testing Library). Verify text content and role presence.
