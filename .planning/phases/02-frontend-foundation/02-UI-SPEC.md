# UI Design Contract — Phase 2: Frontend Foundation

This document defines the visual and interaction contract for the `todo_web` frontend. It establishes the "Premium Dark Mode" aesthetic and provides the CSS tokens and layout structure for implementation.

## 1. Brand & Aesthetic
- **Core Vibe**: Modern, focused, and premium.
- **Aesthetic**: "Deep Space" Dark Mode. High contrast between text and background, using Indigo as a vibrant accent.
- **Visual Style**: Flat design with subtle elevations (via background color shifts and shadows). Smooth transitions (0.2s) on all interactive elements.

## 2. Design Tokens (CSS Custom Properties)

These tokens will be implemented in `src/styles/base.css` and used throughout the application via CSS Modules.

### 2.1 Colors (Dark Mode Foundation)
```css
:root {
  /* Backgrounds */
  --color-bg-base: #020617;      /* Slate 950 - Page background */
  --color-bg-surface: #0f172a;   /* Slate 900 - App container */
  --color-bg-card: #1e293b;      /* Slate 800 - Task items, modals */
  --color-bg-input: #1e293b;     /* Slate 800 - Input background */

  /* Borders & Dividers */
  --color-border: #334155;       /* Slate 700 */
  --color-border-focus: #6366f1; /* Indigo 500 */

  /* Accents */
  --color-primary: #6366f1;       /* Indigo 500 */
  --color-primary-hover: #4f46e5; /* Indigo 600 */
  --color-primary-glow: rgba(99, 102, 241, 0.15);

  /* Typography */
  --color-text-primary: #f8fafc;   /* Slate 50 - Headings, active text */
  --color-text-secondary: #94a3b8; /* Slate 400 - Body text, labels */
  --color-text-muted: #64748b;     /* Slate 500 - Placeholders, disabled */

  /* Status */
  --color-error: #ef4444;        /* Red 500 */
  --color-success: #10b981;      /* Emerald 500 */
}
```

### 2.2 Typography
- **Font Family**: `Inter`, `system-ui`, `-apple-system`, `sans-serif`.
- **Scale**:
  - `--font-size-xs`: 0.75rem (12px)
  - `--font-size-sm`: 0.875rem (14px)
  - `--font-size-base`: 1rem (16px)
  - `--font-size-lg`: 1.125rem (18px)
  - `--font-size-xl`: 1.25rem (20px)
  - `--font-size-2xl`: 1.5rem (24px)

### 2.3 Spacing & Radius
- **Base Grid**: 8px.
- **Border Radius**:
  - `--radius-sm`: 4px
  - `--radius-md`: 8px
  - `--radius-lg`: 12px
  - `--radius-full`: 9999px

## 3. Layout (The App Shell)

The application uses a **Centered Card Layout** to maintain focus and a premium feel.

- **Layout Container**: A full-viewport flex container (`100vh`) with `--color-bg-base`.
- **App Card**: A centered container with:
  - `max-width: 600px`
  - `width: 90%`
  - `background: var(--color-bg-surface)`
  - `border: 1px solid var(--color-border)`
  - `border-radius: var(--radius-lg)`
  - `padding: 24px`
  - `box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5)`

## 4. Components Baseline

### 4.1 Buttons
- **Primary**: Solid Indigo background, White text.
- **Hover**: Subtle scale (`scale(1.02)`) and background shift.

### 4.2 Inputs
- **Focus**: Border changes to `--color-primary`, box-shadow `0 0 0 4px var(--color-primary-glow)`.

### 4.3 Task Items
- **Interactions**: Hover highlight, line-through on completion.

## 5. Interaction Guidelines
- **Transitions**: `transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);`

---

*Phase: 2-Frontend Foundation*
*Approved: 2026-05-03*
